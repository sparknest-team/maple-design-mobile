import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { DateRangePicker } from '../../date-range'
import Picker from '../../picker/Picker.vue'
import { DatePicker } from '../index'

it('selects a week across the year boundary using the configured week start', async () => {
  const panel = mount(DatePicker, {
    props: { type: 'week', defaultPickerValue: '2025-01-03', dayStartOfWeek: 1 },
    slots: { extra: '<small>Week information</small>' },
  })
  expect(panel.findAll('small')).toHaveLength(1)
  const jan = panel.get('[data-month="2025-01"]')
  await jan.get('.mp-calendar-viewport__week-row button').trigger('click')
  expect(panel.emitted('update:modelValue')?.[0]).toEqual(['2024-12-30'])
  panel.unmount()
})

it('selects quarters with paired picker wheels in part mode', async () => {
  const panel = mount(DateRangePicker, {
    props: { type: 'quarter', defaultPickerValue: ['2025-01', '2026-01'] },
  })
  const picker = panel.getComponent(Picker)
  expect(picker.props('columns')).toHaveLength(4)
  expect(panel.find('.mp-date-range-picker__summaries').exists()).toBe(false)
  picker.vm.$emit('change', ['2025', '01', '2025', '07'])
  await panel.vm.$nextTick()
  expect(panel.emitted('update:modelValue')?.[0]).toEqual([['2025-01', '2025-07']])
  panel.unmount()
})

it.each([
  [true, ['2025-01-10 18:00:00', '2025-01-20 09:00:00']],
  [false, ['2025-01-10 09:00:00', '2025-01-20 18:00:00']],
] as const)('applies exchange-time=%s to renderer candidates', async (exchangeTime, expected) => {
  const panel = mount(DateRangePicker, {
    props: { showTime: true, exchangeTime },
  })
  panel.getComponent({ name: 'MpDatePanelContent' }).vm.$emit('select', ['2025-01-20 09:00:00', '2025-01-10 18:00:00'])
  expect(panel.emitted('update:modelValue')?.[0]).toEqual([expected])
  panel.unmount()
})
