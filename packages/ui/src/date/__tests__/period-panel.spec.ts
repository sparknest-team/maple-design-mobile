import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { DateRangePicker } from '../../date-range'
import { DatePicker } from '../index'

it('selects a week across the year boundary using the configured week start', async () => {
  const panel = mount(DatePicker, {
    props: { type: 'week', defaultPickerValue: '2025-01-03', dayStartOfWeek: 1 },
    slots: { extra: '<small>Week information</small>' },
  })
  expect(panel.findAll('small')).toHaveLength(1)
  await panel.get('.mp-date-period-picker__choices button').trigger('click')
  expect(panel.emitted('update:modelValue')?.[0]).toEqual(['2024-12-30'])
})

it('selects both quarters with separate draft and commit events', async () => {
  const panel = mount(DateRangePicker, {
    props: { type: 'quarter', defaultPickerValue: ['2025-01', '2026-01'] },
  })
  const choices = panel.findAll('.mp-date-period-picker__choices button')
  expect(choices).toHaveLength(4)
  await choices[0].trigger('click')
  expect(panel.emitted('update:modelValue')).toBeUndefined()
  expect(panel.find('.mp-date-period-picker__endpoints').exists()).toBe(false)
  await choices[2].trigger('click')
  expect(panel.emitted('update:modelValue')?.[0]).toEqual([['2025-01', '2025-07']])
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
})
