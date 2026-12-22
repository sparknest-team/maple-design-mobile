import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { mockScrollIntoView } from '../../utils/test'
import DatePicker from '../DatePicker.vue'

mockScrollIntoView()
describe('calendar controlled viewport adapter', () => {
  it('requests navigation, restores rejected viewport, and accepts a later prop update', async () => {
    const wrapper = mount(DatePicker, {
      attachTo: document.body,
      props: {
        interactiveMode: 'page',
        modelValue: '2025-01-15',
        pickerValue: '2025-01-01',
      },
    })
    await nextTick()
    const title = () => wrapper.find('.mp-date-picker-header__value').text()
    const original = title()
    await wrapper.findAll('.mp-date-picker-header__arrow')[1].trigger('click')
    await nextTick()
    expect(wrapper.emitted('update:pickerValue')?.[0]).toEqual(['2024-12-01'])
    expect(title()).toBe(original)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper.setProps({ pickerValue: '2024-12-01' })
    await nextTick()
    expect(title()).not.toBe(original)
    await wrapper.setProps({ shortcuts: [{ label: 'next', value: '2025-02-01' }] })
    const accepted = title()
    await wrapper.get('.mp-date-panel__mode-button--quick').trigger('click')
    await nextTick()
    const item = wrapper.get('.mp-date-range-quick-panel__item').element as HTMLButtonElement
    item.dispatchEvent(new FocusEvent('focus'))
    await nextTick()
    expect(wrapper.find('.mp-date-picker-header__value').exists()).toBe(false)
    expect(wrapper.emitted('update:pickerValue')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper.get('.mp-date-panel__mode-button--custom').trigger('click')
    await nextTick()
    expect(title()).toBe(accepted)
    wrapper.unmount()
  })
})
