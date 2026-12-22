import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import Picker from '../../picker/Picker.vue'
import DateRangePicker from '../DateRangePicker.vue'

for (const interactiveMode of ['picker', 'scroll', 'page']) {
  it(`${interactiveMode} summaries select endpoints while view controls switch or expand time without mutating model`, async () => {
    const wrapper = mount(DateRangePicker, {
      props: {
        rangeGrouping: 'endpoint',
        interactiveMode,
        showTime: true,
        modelValue: ['2026-09-10 09:00:00', '2026-09-18 18:00:00'],
      },
    })
    try {
      expect(wrapper.find('.mp-date-range-picker__view-toggle').exists()).toBe(false)
      expect(wrapper.find('.mp-temporal-current').exists()).toBe(false)
      expect(wrapper.find('.mp-date-range-picker__summaries').exists()).toBe(false)
      const modeSwitch = wrapper.get('.mp-date-panel__mode-switch')
      const endpointTabs = modeSwitch.findAll('.mp-date-panel__endpoint-tab')
      expect(endpointTabs).toHaveLength(2)
      expect(endpointTabs.map((el) => el.text())).toEqual(['开始', '结束'])
      await endpointTabs[1].trigger('click')
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()

      if (interactiveMode === 'picker') {
        expect(wrapper.find('.mp-date-range-picker__floating-time').exists()).toBe(false)
        const views = () => wrapper.findAll('.mp-date-wheel__views button')
        expect(views().map((btn) => btn.text())).toEqual(['2026-09-18', '18:00:00'])
        expect(views()[0].attributes('aria-pressed')).toBe('true')
        await views()[1].trigger('click')
        expect(views()[1].attributes('aria-pressed')).toBe('true')
        expect(wrapper.find('.mp-date-range-picker__time-wheel').exists()).toBe(true)
        await endpointTabs[0].trigger('click')
        expect(views()[1].attributes('aria-pressed')).toBe('true')
        expect(views().map((btn) => btn.text())).toEqual(['2026-09-10', '09:00:00'])
        await views()[0].trigger('click')
        expect(views()[0].attributes('aria-pressed')).toBe('true')
        expect(wrapper.find('.mp-date-range-picker__date-wheel').exists()).toBe(true)
      } else {
        expect(wrapper.find(interactiveMode === 'page' ? '.mp-calendar-grid' : '.mp-calendar-viewport').exists()).toBe(
          true,
        )
        const floating = () => wrapper.get('.mp-date-range-picker__floating-time').getComponent(Picker)
        const toggle = wrapper.get('.mp-date-panel__time-toggle')
        expect(floating().props('optionCount')).toBe(1)
        expect(floating().props('modelValue')).toEqual(['18', '00', '00'])
        await toggle.trigger('click')
        expect(toggle.attributes('aria-expanded')).toBe('true')
        expect(floating().props('optionCount')).toBe(6)
        await endpointTabs[0].trigger('click')
        expect(toggle.attributes('aria-expanded')).toBe('true')
        expect(floating().props('modelValue')).toEqual(['09', '00', '00'])
        await toggle.trigger('click')
        expect(toggle.attributes('aria-expanded')).toBe('false')
        expect(floating().props('optionCount')).toBe(1)
      }
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    } finally {
      wrapper.unmount()
    }
  })
}
