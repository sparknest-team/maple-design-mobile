import { createApp } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test, vi } from 'vitest'
import Alert from '..'
import VarAlert from '../Alert.vue'

test('alert plugin', () => {
  const app = createApp({}).use(Alert)
  expect(app.component(Alert.name)).toBeTruthy()
})

describe('alert props', () => {
  test('type modifier', () => {
    ;['info', 'success', 'warning', 'danger', 'default'].forEach((status) => {
      const wrapper = mount(VarAlert, { props: { status } })
      expect(wrapper.find('.mp-alert').classes()).toContain(`mp-alert--${status}`)
      wrapper.unmount()
    })
  })

  test('variant modifier', () => {
    ;['standard', 'tonal', 'outline'].forEach((variant) => {
      const wrapper = mount(VarAlert, { props: { variant } })
      expect(wrapper.find('.mp-alert').classes()).toContain(`mp-alert--${variant}`)
      wrapper.unmount()
    })
  })

  test('default status shows built-in icon', () => {
    const wrapper = mount(VarAlert, { props: { status: 'default' } })
    expect(wrapper.find('.mp-alert__icon svg').exists()).toBe(true)
  })

  test('showIcon controls the custom icon for default status', async () => {
    const wrapper = mount(VarAlert, {
      props: { status: 'default' },
      slots: { icon: '<i class="custom-icon" />' },
    })
    expect(wrapper.find('.mp-alert__icon .custom-icon').exists()).toBe(true)
    await wrapper.setProps({ showIcon: false })
    expect(wrapper.find('.mp-alert__icon').exists()).toBe(false)
  })

  test('showIcon=false hides icon', () => {
    const wrapper = mount(VarAlert, { props: { status: 'info', showIcon: false } })
    expect(wrapper.find('.mp-alert__icon').exists()).toBe(false)
  })

  test('closable click triggers onClose', async () => {
    const onClose = vi.fn()
    const wrapper = mount(VarAlert, { props: { closable: true, onClose } })
    await wrapper.find('.mp-alert__close-btn').trigger('click')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  test('banner / center modifiers', () => {
    const w1 = mount(VarAlert, { props: { banner: true } })
    expect(w1.find('.mp-alert').classes()).toContain('mp-alert--banner')
    const w2 = mount(VarAlert, { props: { center: true } })
    expect(w2.find('.mp-alert').classes()).toContain('mp-alert--center')
  })

  test('color overrides background-color', () => {
    const wrapper = mount(VarAlert, { props: { color: 'rgb(0, 128, 0)' } })
    const el = wrapper.find('.mp-alert').element
    expect(el.style.backgroundColor).toBe('rgb(0, 128, 0)')
  })

  test('title slot beats title prop', () => {
    const wrapper = mount(VarAlert, {
      props: { title: 'A' },
      slots: { title: 'B' },
    })
    expect(wrapper.find('.mp-alert__title').text()).toBe('B')
  })
})
