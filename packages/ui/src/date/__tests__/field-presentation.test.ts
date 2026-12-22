import { defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import DateRange from '../../date-range/DateRange.vue'
import DateRangePicker from '../../date-range/DateRangePicker.vue'
import DateInput from '../Date.vue'
import DatePicker from '../DatePicker.vue'

const Panel = defineComponent({ props: ['options'], template: '<div />' })
const Surface = defineComponent({ template: '<div><slot /><slot name="content" /></div>' })
const wrappers: ReturnType<typeof mount>[] = []
afterEach(() => wrappers.splice(0).forEach((wrapper) => wrapper.unmount()))
describe('mobile date interactiveMode ownership', () => {
  for (const range of [false, true]) {
    it(`honors the root interactiveMode in inline views (range=${range})`, async () => {
      const nested = { interactiveMode: 'picker' as const, dayStartOfWeek: 1 as const }
      const global = { stubs: { Trigger: Surface, MpTrigger: Surface, teleport: true } }
      const wrapper = range
        ? mount(DateRange, {
            props: {
              rangeGrouping: 'endpoint',
              defaultOpen: true,
              modelValue: ['2025-01-15', '2025-01-20'],
              dayStartOfWeek: 1,
            },
            global,
          })
        : mount(DateInput, { props: { defaultOpen: true, modelValue: '2025-01-15', datePickerProps: nested }, global })
      wrappers.push(wrapper)
      expect(wrapper.find('.mp-picker').exists()).toBe(false)
      expect(wrapper.find('.mp-calendar-viewport[data-mode="scroll"]').exists()).toBe(true)
      await wrapper.setProps({ interactiveMode: 'page' })
      expect(wrapper.find('.mp-calendar-grid').exists()).toBe(true)
      expect(wrapper.find('.mp-picker').exists()).toBe(false)
      await wrapper.setProps({ interactiveMode: 'line' })
      expect(wrapper.find('.mp-calendar-viewport[data-mode="line"]').exists()).toBe(true)
      expect(wrapper.find('.mp-picker').exists()).toBe(false)
      await wrapper.setProps({ interactiveMode: 'picker' })
      expect(wrapper.find('.mp-picker').exists()).toBe(true)
      expect(wrapper.find('.mp-calendar-viewport').exists()).toBe(false)
      await wrapper.setProps({ interactiveMode: 'scroll' })
      expect(wrapper.find('.mp-picker').exists()).toBe(false)
      expect(wrapper.find('.mp-calendar-viewport[data-mode="scroll"]').exists()).toBe(true)
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(wrapper.emitted('select')).toBeUndefined()
    })
    it(`switches standalone picker across all four interactiveMode values (range=${range})`, async () => {
      const wrapper = range
        ? mount(DateRangePicker, {
            props: { rangeGrouping: 'endpoint', modelValue: ['2025-01-15', '2025-01-20'] },
          })
        : mount(DatePicker, {
            props: { modelValue: '2025-01-15' },
          })
      wrappers.push(wrapper)
      expect(wrapper.find('.mp-calendar-viewport[data-mode="scroll"]').exists()).toBe(true)
      await wrapper.setProps({ interactiveMode: 'page' })
      expect(wrapper.find('.mp-calendar-grid').exists()).toBe(true)
      await wrapper.setProps({ interactiveMode: 'line' })
      expect(wrapper.find('.mp-calendar-viewport[data-mode="line"]').exists()).toBe(true)
      await wrapper.setProps({ interactiveMode: 'picker' })
      expect(wrapper.find('.mp-picker').exists()).toBe(true)
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
    it(`ignores a nested selector in favor of the resolved root (range=${range})`, async () => {
      // Deliberately simulate an untyped JS caller; legal Options will omit this key.
      const nested = { interactiveMode: 'picker' as const, dayStartOfWeek: 1 as const }
      const global = { stubs: { DatePanel: Panel, Trigger: Surface, MpTrigger: Surface, teleport: true } }
      const wrapper = range
        ? mount(DateRange, { props: { rangeGrouping: 'endpoint', defaultOpen: true, dayStartOfWeek: 1 }, global })
        : mount(DateInput, { props: { defaultOpen: true, datePickerProps: nested }, global })
      wrappers.push(wrapper)
      expect(wrapper.getComponent(Panel).props('options').interactiveMode).toBe('scroll')
      expect(wrapper.getComponent(Panel).props('options').dayStartOfWeek).toBe(1)
      await wrapper.setProps({ interactiveMode: 'picker', showTime: true })
      expect(wrapper.getComponent(Panel).props('options').interactiveMode).toBe('picker')
    })
  }
})
