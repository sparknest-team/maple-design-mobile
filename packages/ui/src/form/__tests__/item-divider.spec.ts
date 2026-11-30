import { h, nextTick, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Form from '../Form.vue'
import FormItem from '../FormItem.vue'

test('divides adjacent items within each group as fields and the form setting change', async () => {
  const visible = ref(true)
  const item = (label: string) => h(FormItem, { key: label, label })
  const wrapper = mount(Form, {
    slots: {
      default: () => [
        item('Name'),
        visible.value && item('Phone'),
        h('section', [item('City'), item('Street')]),
        item('Notes'),
      ],
    },
  })
  const divided = () => wrapper.findAll('.mp-form-item--divided + .mp-form-item--divided')
  expect(divided()).toHaveLength(0)
  await wrapper.setProps({ itemDivider: true })
  expect(divided()).toHaveLength(2)
  visible.value = false
  await nextTick()
  expect(divided()).toHaveLength(1)
  await wrapper.setProps({ itemDivider: false })
  expect(divided()).toHaveLength(0)
  wrapper.unmount()
})
