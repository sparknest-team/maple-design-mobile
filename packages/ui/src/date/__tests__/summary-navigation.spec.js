import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import DateRangePicker from '../../date-range/DateRangePicker.vue'
import Picker from '../../picker/Picker.vue'
import DatePicker from '../DatePicker.vue'

it('date page mode has no summary and opens header year-month picker without hiding date grid', async () => {
  const wrapper = mount(DatePicker, {
    props: { type: 'date', interactiveMode: 'page', modelValue: '2026-10-19', disableConfirm: false },
  })
  try {
    expect(wrapper.find('.mp-date-picker__title').exists()).toBe(false)
    expect(wrapper.find('.mp-date-picker__summary-label').exists()).toBe(false)
    expect(wrapper.find('.mp-date-picker__summary').exists()).toBe(false)
    const header = wrapper.get('.mp-date-picker-header__value')
    const labelBtn = header.get('.mp-calendar-grid__header-label')
    expect(labelBtn.element.tagName).toBe('BUTTON')
    expect(labelBtn.attributes('type')).toBe('button')
    expect(labelBtn.text()).toBe('2026-10')

    await labelBtn.trigger('click')
    expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(true)
    expect(wrapper.find('.mp-calendar-grid[data-level="date"]').exists()).toBe(true)

    await wrapper.get('.mp-calendar-grid__header-popover').trigger('keydown', { key: 'Escape' })
    expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(false)
    expect(wrapper.emitted('select')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  } finally {
    wrapper.unmount()
  }
})

for (const [type, value, cols] of [
  ['month', '2026-10', 2],
  ['year', '2026', 1],
  ['quarter', '2026-04', 2],
]) {
  it(`${type} has no summary and renders a ${cols}-column picker wheel`, () => {
    const wrapper = mount(DatePicker, {
      props: { type, interactiveMode: 'page', modelValue: value, disableConfirm: false },
    })
    try {
      expect(wrapper.find('.mp-date-picker__title').exists()).toBe(false)
      expect(wrapper.find('.mp-date-picker__summary-label').exists()).toBe(false)
      expect(wrapper.find('.mp-date-picker__summary').exists()).toBe(false)
      expect(wrapper.find('.mp-calendar-grid').exists()).toBe(false)
      expect(wrapper.getComponent(Picker).props('columns')).toHaveLength(cols)
      expect(wrapper.emitted('select')).toBeUndefined()
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    } finally {
      wrapper.unmount()
    }
  })
}

it('jumps datetime calendar via header year-month picker while keeping floating time mounted', async () => {
  const wrapper = mount(DatePicker, {
    props: {
      showTime: true,
      interactiveMode: 'page',
      modelValue: '2026-10-19 09:30:00',
      disableConfirm: false,
    },
  })
  try {
    await wrapper.get('.mp-calendar-grid__header-label').trigger('click')
    expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(true)
    expect(wrapper.find('.mp-date-picker__floating-time').exists()).toBe(true)
    expect(wrapper.find('.mp-date-picker__summary').exists()).toBe(false)
    const headerPicker = wrapper.get('.mp-calendar-grid__header-popover').findComponent(Picker)
    headerPicker.vm.$emit('change', ['2026', '12'])
    await wrapper.vm.$nextTick()
    expect(wrapper.get('.mp-calendar-grid__header-label').text()).toBe('2026-12')
    expect(wrapper.get('.mp-calendar-grid[data-level="date"]').isVisible()).toBe(true)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  } finally {
    wrapper.unmount()
  }
})

for (const showTime of [false, true]) {
  it(`range summary closes header popover and returns to the selected endpoint without selecting a value (showTime=${showTime})`, async () => {
    const wrapper = mount(DateRangePicker, {
      props: {
        rangeGrouping: 'endpoint',
        interactiveMode: 'page',
        showTime,
        modelValue: showTime ? ['2026-10-19 09:30:00', '2026-10-25 18:00:00'] : ['2026-10-19', '2026-10-25'],
      },
    })
    try {
      await wrapper.get('.mp-calendar-grid__header-label').trigger('click')
      expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(true)
      await wrapper.findAll('.mp-date-panel__endpoint-tab')[0].trigger('click')
      expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(false)
      expect(wrapper.find('.mp-calendar-grid[data-level="date"]').exists()).toBe(true)
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    } finally {
      wrapper.unmount()
    }
  })
}
