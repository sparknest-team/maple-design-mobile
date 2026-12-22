import { createApp } from 'vue'
import { mount } from '@vue/test-utils'
import { expect, test, vi } from 'vitest'
import DateRange from '../..'
import { delay } from '../../../utils/test'
import VarDateRangePicker from '../../DateRangePicker.vue'

test('date-range-picker plugin', () => {
  const app = createApp({}).use(DateRange)
  expect(app.component(VarDateRangePicker.name)).toBeTruthy()
})

test('date-range-picker scroll interactiveMode', async () => {
  const wrapper = mount(VarDateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: ['2024-01-01', '2024-01-15'],
      interactiveMode: 'scroll',
    },
  })

  await delay(0)

  expect(wrapper.find('.mp-date-range-picker--calendar').exists()).toBeTruthy()
  expect(wrapper.find('.mp-calendar-viewport').exists()).toBeTruthy()
  expect(wrapper.find('.mp-date-range-picker__summaries').exists()).toBe(false)
  expect(wrapper.findAll('.mp-date-panel__endpoint-tab')).toHaveLength(2)

  wrapper.unmount()
})

test('date-range-picker picker interactiveMode', async () => {
  const onUpdateModelValue = vi.fn()
  const wrapper = mount(VarDateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: ['2024-01-01', '2024-12-31'],
      interactiveMode: 'picker',
      'onUpdate:modelValue': onUpdateModelValue,
    },
  })

  await delay(0)

  expect(wrapper.find('.mp-date-range-picker__summaries').exists()).toBe(false)
  expect(wrapper.findAll('.mp-date-panel__endpoint-tab')).toHaveLength(2)
  expect(wrapper.find('.mp-picker').exists()).toBeTruthy()
  expect(wrapper.findAll('.mp-date-picker').length).toBe(0)

  const endTab = wrapper.findAll('.mp-date-panel__endpoint-tab')[1]
  await endTab.trigger('click')
  expect(endTab.attributes('aria-pressed')).toBe('true')
  expect(onUpdateModelValue).not.toHaveBeenCalled()

  wrapper.unmount()
})

test('date-range-picker picker year type', async () => {
  const wrapper = mount(VarDateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: ['2020', '2024'],
      interactiveMode: 'picker',
      type: 'year',
    },
  })

  await delay(0)

  expect(wrapper.find('.mp-picker').exists()).toBeTruthy()
  expect(wrapper.text()).toContain('2020')
  expect(wrapper.text()).toContain('2024')

  wrapper.unmount()
})

test('date-range-picker show-time calendarPicker', async () => {
  const wrapper = mount(VarDateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: ['2025-01-15 10:29', '2025-01-16 11:29'],
      showTime: true,
      timeFields: ['hour', 'minute'],
      format: 'YYYY-MM-DD HH:mm',
      valueFormat: 'YYYY-MM-DD HH:mm',
    },
  })

  await delay(0)

  expect(wrapper.find('.mp-calendar-viewport').exists()).toBeTruthy()
  expect(wrapper.find('.mp-date-range-picker__floating-time').exists()).toBeTruthy()
  await wrapper.get('.mp-date-panel__time-toggle').trigger('click')
  expect(wrapper.find('.mp-picker').exists()).toBeTruthy()
  expect(wrapper.findAll('.mp-date-range-picker__column-label').length).toBe(2)
  expect(wrapper.find('.mp-time-picker').exists()).toBeFalsy()

  wrapper.unmount()
})

test('date-range-picker show-time picker', async () => {
  const wrapper = mount(VarDateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: ['2025-01-15 10:29', '2025-01-16 11:29'],
      showTime: true,
      timeFields: ['hour', 'minute'],
      format: 'YYYY-MM-DD HH:mm',
      valueFormat: 'YYYY-MM-DD HH:mm',
      interactiveMode: 'picker',
    },
  })

  await delay(0)

  expect(wrapper.find('.mp-date-range-picker--with-time').exists()).toBeTruthy()
  expect(wrapper.findAll('.mp-date-panel__endpoint-tab')).toHaveLength(2)
  const views = () => wrapper.findAll('.mp-date-wheel__views button')
  expect(views()[0].text()).toBe('2025-01-15')
  expect(views()[1].text()).toBe('10:29:00')
  expect(wrapper.find('.mp-picker').exists()).toBeTruthy()
  expect(wrapper.findAll('.mp-date-range-picker__column-label').length).toBe(3)
  await views()[1].trigger('click')
  expect(wrapper.findAll('.mp-date-range-picker__column-label').length).toBe(2)
  expect(wrapper.find('.mp-date-range-picker__summary-times').exists()).toBeFalsy()
  expect(wrapper.text()).toContain('2025-01-15')
  await views()[0].trigger('click')
  expect(wrapper.findAll('.mp-date-range-picker__column-label').length).toBe(3)
  expect(views()[1].text()).toBe('10:29:00')

  wrapper.unmount()
})

test('range calendar forwards numeric week start and updates it reactively', async () => {
  const wrapper = mount(VarDateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: ['2024-01-01', '2024-01-15'],
      dayStartOfWeek: 1,
    },
  })
  await delay(0)
  expect(wrapper.find('.mp-calendar-viewport__weekday').text()).toBe('一')
  await wrapper.setProps({ dayStartOfWeek: 6 })
  await delay(0)
  expect(wrapper.find('.mp-calendar-viewport__weekday').text()).toBe('六')
  wrapper.unmount()
})
