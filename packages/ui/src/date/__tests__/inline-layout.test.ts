import { defineComponent, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import DateRange from '../../date-range/DateRange.vue'
import Picker from '../../picker/Picker.vue'
import DateInput from '../Date.vue'
import DatePicker from '../DatePicker.vue'

const Surface = defineComponent({ template: '<div><slot /><slot name="content" /></div>' })
const wrappers: ReturnType<typeof mount>[] = []
afterEach(() => wrappers.splice(0).forEach((wrapper) => wrapper.unmount()))

describe('inline date time controls', () => {
  it('renders calendar and collapsible floating time simultaneously and confirms its draft', async () => {
    const wrapper = mount(DateInput, {
      attachTo: document.body,
      props: { defaultOpen: true, modelValue: '2026-10-20 09:30:00', showTime: true, disableConfirm: false },
      global: { stubs: { Trigger: Surface, MpTrigger: Surface, teleport: true } },
    })
    wrappers.push(wrapper)
    expect(wrapper.get('.mp-date-picker__body').isVisible()).toBe(true)
    expect(wrapper.find('.mp-date-picker__view-tabs').exists()).toBe(false)
    expect(wrapper.get('.mp-date-picker__floating-time').isVisible()).toBe(true)
    const toggle = wrapper.get('.mp-date-panel__time-toggle')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    const picker = wrapper.getComponent(Picker)
    expect(picker.props('optionCount')).toBe(1)
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(wrapper.get('.mp-date-picker__body').isVisible()).toBe(true)
    expect(picker.props('optionCount')).toBe(6)
    expect(picker.props('columns')).toHaveLength(3)
    picker.vm.$emit('change', ['10', '30', '00'])
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper.get('.mp-date-panel-actions .mp-button:last-child').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0][0]).toBe('2026-10-20 10:30:00')
  })

  it('expands and collapses range floating time alongside the calendar without committing', async () => {
    const wrapper = mount(DateRange, {
      attachTo: document.body,
      props: {
        rangeGrouping: 'endpoint',
        defaultOpen: true,
        modelValue: ['2026-10-20 09:30:00', '2026-10-25 18:00:00'],
        showTime: true,
      },
      global: { stubs: { Trigger: Surface, MpTrigger: Surface, teleport: true } },
    })
    wrappers.push(wrapper)
    expect(wrapper.get('.mp-calendar-viewport').isVisible()).toBe(true)
    expect(wrapper.get('.mp-date-range-picker__floating-time').isVisible()).toBe(true)
    const toggle = wrapper.get('.mp-date-panel__time-toggle')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(wrapper.getComponent(Picker).props('optionCount')).toBe(1)
    expect(wrapper.getComponent(Picker).props('modelValue')).toEqual(['09', '30', '00'])
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(wrapper.getComponent(Picker).props('optionCount')).toBe(6)
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(wrapper.get('.mp-calendar-viewport').isVisible()).toBe(true)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('keeps the standalone picker presentation independent of the inline layout', () => {
    const wrapper = mount(DatePicker, {
      props: { interactiveMode: 'picker', showTime: true, modelValue: '2026-10-20 09:30:00' },
    })
    wrappers.push(wrapper)
    expect(wrapper.find('.mp-date-picker--side-by-side-time').exists()).toBe(false)
    expect(wrapper.getComponent(Picker).props('columns')).toHaveLength(3)
  })
})
