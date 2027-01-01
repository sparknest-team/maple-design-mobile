import { flushPromises, mount } from '@vue/test-utils'
import { expect, test, vi } from 'vitest'
import Upload from '..'
import { useDemoControls } from '../../../test-utils/demo-controls'
import Button from '../../button'
import Space from '../../space'
import Demo from '../example/regressions/metadata-request.vue'

useDemoControls()

vi.mock('@maple-design/ui-vue', () => import('..'))
test('metadata rejection settles once and late rejected canceled work cannot overwrite retries', async () => {
  const wrapper = mount(Demo, { global: { components: { MpUpload: Upload, MpButton: Button, MpSpace: Space } } })
  const click = async (name) => {
    await wrapper
      .findAll('button')
      .find((button) => button.text() === name)
      .trigger('click')
    await flushPromises()
  }
  try {
    await wrapper.get('input').setValue('http://127.0.0.1:4197/upload')
    await click('加入合成文件')
    await click('提交元数据请求')
    await click('拒绝签名')
    await click('返回负载')
    expect(wrapper.text()).toContain('metadata-1.txt: error')
    expect(wrapper.get('p[role=status]').text()).toContain('错误：1')
    await click('提交元数据请求')
    await click('返回负载')
    expect(wrapper.text()).toContain('metadata-1.txt: uploading')
    await click('拒绝签名')
    expect(wrapper.get('p[role=status]').text()).toContain('错误：2')
    await click('提交元数据请求')
    await click('拒绝负载')
    await click('返回签名')
    expect(wrapper.get('p[role=status]').text()).toContain('错误：3')
    await click('提交元数据请求')
    await click('取消元数据请求')
    await click('拒绝签名')
    await click('拒绝负载')
    expect(wrapper.text()).toContain('metadata-1.txt: canceled')
    expect(wrapper.get('p[role=status]').text()).toContain('发送：0；成功：0；错误：3')
    await click('重置元数据示例')
    expect(wrapper.get('p[role=status]').text()).toContain('发送：0；成功：0；错误：0')
  } finally {
    wrapper.unmount()
  }
})
test('metadata demo cancels either unresolved metadata branch via AbortSignal before completion', async () => {
  const wrapper = mount(Demo, { global: { components: { MpUpload: Upload, MpButton: Button, MpSpace: Space } } })
  const click = async (name) => {
    await wrapper
      .findAll('button')
      .find((button) => button.text() === name)
      .trigger('click')
    await flushPromises()
  }
  try {
    await wrapper.get('input').setValue('http://127.0.0.1:4197/upload')
    await click('加入合成文件')
    for (const [first, second] of [
      ['返回签名', '返回负载'],
      ['返回负载', '返回签名'],
    ]) {
      await click('提交元数据请求')
      await click(first)
      await click('取消元数据请求')
      await click(second)
      expect(wrapper.get('[role=status]').text()).toContain('发送：0')
      expect(wrapper.text()).toContain('metadata-1.txt: canceled')
    }
    await click('提交元数据请求')
    await click('返回签名')
    expect(wrapper.get('[role=status]').text()).toContain('发送：0')
    await click('返回负载')
    expect(wrapper.get('[role=status]').text()).toContain('发送：1；成功：1；错误：0')
    expect(wrapper.text()).toContain('metadata-1.txt: success')
    expect(wrapper.findComponent(Upload).props('modelValue')[0].url).toBe('http://127.0.0.1:4197/upload/metadata-1.txt')
  } finally {
    wrapper.unmount()
  }
})
