import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Message, { _MessageComponent, messageProps } from '..'

beforeEach(() => vi.useFakeTimers())
afterEach(async () => {
  Message.clear()
  await vi.runAllTimersAsync()
  document.body.innerHTML = ''
  Message.resetDefaultOptions()
  vi.useRealTimers()
})
describe('Message default variant contract', () => {
  it('uses default for component and imperative defaults', async () => {
    Message.resetDefaultOptions()
    expect(messageProps.variant.default).toBe('default')
    const wrapper = mount(_MessageComponent, { props: { open: true, popupContainer: false, duration: 0 } })
    expect(wrapper.find('.mp-message--variant-default').exists()).toBe(true)
    wrapper.unmount()
    Message({ content: 'Default', duration: 0 })
    await Promise.resolve()
    expect(document.body.querySelector('.mp-message--variant-default')).toBeTruthy()
  })
  it('opens a primary message with the text variant', async () => {
    Message.primary({ variant: 'text', content: 'Update available' })
    await Promise.resolve()
    const panel = document.body.querySelector('.mp-message__wrapper-primary.mp-message--variant-text')
    expect(panel?.textContent).toContain('Update available')
    expect(panel?.querySelector('svg')).toBeTruthy()
  })
  it('shows the default status icon until explicitly hidden', async () => {
    const wrapper = mount(_MessageComponent, { props: { open: true, popupContainer: false, duration: 0 } })
    expect(wrapper.find('.mp-message__icon svg').exists()).toBe(true)
    await wrapper.setProps({ showIcon: false })
    expect(wrapper.find('.mp-message__icon').exists()).toBe(false)
    wrapper.unmount()
  })
  it('toggles the loading icon independently of status and icon visibility', async () => {
    const wrapper = mount(_MessageComponent, {
      props: { open: true, popupContainer: false, duration: 0, status: 'warning', loading: true },
    })
    expect(wrapper.find('.mp-message__wrapper-warning svg.mp-svg-icon--spin').exists()).toBe(true)
    await wrapper.setProps({ showIcon: false })
    expect(wrapper.find('svg.mp-svg-icon--spin').exists()).toBe(false)
    await wrapper.setProps({ showIcon: true, loading: false })
    expect(wrapper.find('.mp-message__wrapper-warning svg').exists()).toBe(true)
    expect(wrapper.find('svg.mp-svg-icon--spin').exists()).toBe(false)
    wrapper.unmount()
  })
  it('supports a styled overlay independently of loading and removes it on update or close', async () => {
    const options = {
      id: 'sync',
      content: 'Syncing',
      overlay: true,
      overlayClass: 'sync-overlay',
      overlayStyle: { backgroundColor: 'transparent' },
    }
    Message(options)
    await Promise.resolve()
    expect(document.querySelector('.mp-message__overlay')).toBeTruthy()
    expect(document.querySelector<HTMLElement>('.sync-overlay')?.style.backgroundColor).toBe('transparent')
    Message.success({ id: 'sync', content: 'Saved', overlay: false })
    await Promise.resolve()
    expect(document.querySelector('.mp-message__overlay')).toBeNull()
    const item = Message.loading(options)
    await Promise.resolve()
    item.close()
    await Promise.resolve()
    expect(document.querySelector('.mp-message__overlay')).toBeNull()
  })
  it('spins the built-in icon while a filled message is loading', async () => {
    Message.loading({ id: 'save', content: 'Saving', status: 'primary', variant: 'default' })
    await Promise.resolve()
    expect(document.body.querySelector('svg.mp-svg-icon--spin')).toBeTruthy()
    Message.success({ id: 'save', content: 'Saved' })
    await Promise.resolve()
    expect(document.body.querySelector('svg.mp-svg-icon--spin')).toBeNull()
  })
  it('preserves explicit variants and resets default options to default', async () => {
    Message.setDefaultOptions({ variant: 'text', duration: 0 })
    Message({ id: 'variant-owner', content: 'Text' })
    await Promise.resolve()
    expect(document.body.querySelector('.mp-message--variant-text')).toBeTruthy()
    Message({ id: 'variant-owner', content: 'Tonal', variant: 'tonal' })
    await Promise.resolve()
    expect(document.body.querySelectorAll('.mp-message')).toHaveLength(1)
    expect(document.body.querySelector('.mp-message--variant-tonal')).toBeTruthy()
    Message.clear()
    Message.resetDefaultOptions()
    Message({ content: 'Reset', duration: 0 })
    await Promise.resolve()
    expect(document.body.querySelector('.mp-message--variant-default')).toBeTruthy()
  })
})
