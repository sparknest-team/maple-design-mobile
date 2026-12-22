import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import DateRangePicker from '../../date-range/DateRangePicker.vue'
import Picker from '../../picker/Picker.vue'
import DatePicker from '../DatePicker.vue'

for (const presentation of ['calendar', 'calendarPicker']) {
  for (const useSeconds of [false, true]) {
    it(`single ${presentation} renders 1-row floating time wheel by default and expands/collapses (seconds=${useSeconds})`, async () => {
      const initial = `2026-10-20 09:45${useSeconds ? ':17' : ''}`
      const wrapper = mount(DatePicker, {
        props: {
          presentation,
          modelValue: initial,
          showTime: true,
          timeFields: useSeconds ? ['hour', 'minute', 'second'] : ['hour', 'minute'],
          format: useSeconds ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD HH:mm',
          valueFormat: useSeconds ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD HH:mm',
        },
      })
      try {
        expect(wrapper.find('.mp-temporal-current').exists()).toBe(false)
        const wheel = wrapper.get('.mp-date-picker__floating-time').getComponent(Picker)
        expect(wheel.props('columns')).toHaveLength(useSeconds ? 3 : 2)
        expect(wheel.props('optionCount')).toBe(1)
        const toggle = wrapper.get('.mp-date-panel__time-toggle')
        expect(toggle.attributes('aria-expanded')).toBe('false')
        await toggle.trigger('click')
        expect(toggle.attributes('aria-expanded')).toBe('true')
        expect(wheel.props('optionCount')).toBe(6)
        await toggle.trigger('click')
        expect(toggle.attributes('aria-expanded')).toBe('false')
        expect(wheel.props('optionCount')).toBe(1)
        wheel.vm.$emit('change', useSeconds ? ['11', '15', '12'] : ['11', '15'])
        await wrapper.vm.$nextTick()
        expect(wrapper.emitted('update:modelValue').at(-1)[0]).toBe(`2026-10-20 11:15${useSeconds ? ':12' : ''}`)
      } finally {
        wrapper.unmount()
      }
    })
  }
}

it('floating time wheel respects readonly without mutating values', async () => {
  const wrapper = mount(DatePicker, {
    props: {
      modelValue: '2026-10-20 09:45:17',
      showTime: true,
      readonly: true,
    },
  })
  try {
    const wheel = wrapper.get('.mp-date-picker__floating-time').getComponent(Picker)
    expect(wheel.props('disabled')).toBe(true)
    wheel.vm.$emit('change', ['10', '00', '00'])
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  } finally {
    wrapper.unmount()
  }
})

for (const showTime of [false, true]) {
  it(`range calendar selects just the active endpoint in endpoint mode (time=${showTime})`, async () => {
    const suffix = showTime ? ' 09:30:00' : ''
    const wrapper = mount(DateRangePicker, {
      props: { rangeGrouping: 'endpoint', showTime, modelValue: [`2026-10-20${suffix}`, `2026-10-25${suffix}`] },
    })
    const oct = () => wrapper.get('[data-month="2026-10"]')
    const selected = () =>
      oct()
        .findAll('button[aria-pressed="true"]')
        .map((el) => el.text())
    try {
      expect(oct().find('[data-in-range]').exists()).toBe(false)
      expect(selected()).toEqual(['20'])
      await wrapper.findAll('.mp-date-panel__endpoint-tab')[1].trigger('click')
      expect(selected()).toEqual(['25'])
      await oct().get('button[aria-label="2026-10-26"]').trigger('click')
      expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual([`2026-10-20${suffix}`, `2026-10-26${suffix}`])
    } finally {
      wrapper.unmount()
    }
  })
}
