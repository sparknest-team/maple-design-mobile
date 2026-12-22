import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import DateRangePicker from '../../date-range/DateRangePicker.vue'
import Picker from '../../picker/Picker.vue'
import DatePicker from '../DatePicker.vue'

const wrappers: ReturnType<typeof mount>[] = []
afterEach(() => wrappers.splice(0).forEach((wrapper) => wrapper.unmount()))

describe('standalone date calendar layout', () => {
  for (const component of [DatePicker, DateRangePicker]) {
    const range = component === DateRangePicker
    it(`defaults to a calendar with collapsible floating time (range=${range})`, async () => {
      const wrapper = mount(component, {
        attachTo: document.body,
        props: {
          ...(range ? { rangeGrouping: 'endpoint' as const } : {}),
          showTime: true,
          disableConfirm: false,
          modelValue: range ? ['2026-10-20 09:30:00', '2026-10-25 18:00:00'] : '2026-10-20 09:30:00',
        },
      })
      wrappers.push(wrapper)
      expect(wrapper.find('.mp-date-range-picker__summaries').exists()).toBe(false)
      expect(wrapper.find('.mp-date-picker__summary').exists()).toBe(false)
      if (range) {
        const header = wrapper.get('.mp-date-panel__header')
        expect(header.element.parentElement?.firstElementChild).toBe(header.element)
        expect(header.findAll('.mp-date-panel__endpoint-tab')).toHaveLength(2)
      }
      expect(wrapper.get('.mp-calendar-viewport').isVisible()).toBe(true)
      expect(
        wrapper.get(range ? '.mp-date-range-picker__floating-time' : '.mp-date-picker__floating-time').isVisible(),
      ).toBe(true)
      const wheel = wrapper.getComponent(Picker)
      expect(wheel.props('optionCount')).toBe(1)
      await wrapper.get('.mp-date-panel__time-toggle').trigger('click')
      expect(wrapper.get('.mp-calendar-viewport').isVisible()).toBe(true)
      expect(wheel.props('optionCount')).toBe(6)
      expect(wheel.props('columns')).toHaveLength(3)
      wheel.vm.$emit('change', ['10', '30', '00'])
      await wrapper.vm.$nextTick()
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      await wrapper.get('.mp-date-panel-actions .mp-button:last-child').trigger('click')
      const value = wrapper.emitted('update:modelValue')?.[0][0]
      expect(range ? (value as string[])[0] : value).toBe('2026-10-20 10:30:00')
    })
    it(`preserves an explicit wheel presentation (range=${range})`, () => {
      const wrapper = mount(component, {
        props: { ...(range ? { rangeGrouping: 'endpoint' as const } : {}), interactiveMode: 'picker', showTime: true },
      })
      wrappers.push(wrapper)
      expect(wrapper.find('.mp-calendar-viewport').exists()).toBe(false)
      expect(wrapper.getComponent(Picker).props('columns')).toHaveLength(3)
    })
  }
})
