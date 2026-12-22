import { nextTick } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DateRangePicker from '../../date-range/DateRangePicker.vue'
import Message from '../../message'
import DatePicker from '../DatePicker.vue'

afterEach(() => {
  Message.clear()
  vi.useRealTimers()
})
describe('date current renderer', () => {
  it('toggles current highlight independently from the current action', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2025, 0, 15, 9, 30, 12))
    const wrapper = mount(DatePicker, {
      props: { modelValue: '2025-01-01', pickerValue: '2025-01-01', showNowButton: false },
    })
    await nextTick()
    const today = () => wrapper.findAll('button[data-temporal-cell][aria-current="date"]')
    expect(today()).toHaveLength(1)
    await wrapper.setProps({ showCurrent: false })
    expect(today()).toHaveLength(0)
    expect(wrapper.find('.mp-date-panel-actions').exists()).toBe(false)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper.setProps({ showNowButton: true })
    await wrapper.find('.mp-date-panel-actions button').trigger('click')
    expect(wrapper.emitted('select')?.[0]?.[0]).toBe('2025-01-15')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper
      .findAll('button')
      .find((button) => button.text() === '确认')!
      .trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2025-01-15'])
    wrapper.unmount()
  })
  it('keeps reversed calendar selections as a draft without moving the other endpoint', async () => {
    const wrapper = mount(DateRangePicker, {
      props: {
        rangeGrouping: 'endpoint',
        modelValue: ['2025-01-05 09:00', '2025-01-10 18:00'],
        showTime: true,
        format: 'YYYY-MM-DD HH:mm',
        valueFormat: 'YYYY-MM-DD HH:mm',
      },
    })
    await nextTick()
    const cell = (day: string) => wrapper.get(`button[data-temporal-cell][aria-label="2025-01-${day}"]`)
    await cell('20').trigger('click')
    await flushPromises()
    expect(wrapper.emitted('select')?.at(-1)?.[0]).toEqual(['2025-01-20 09:00', '2025-01-10 18:00'])
    expect(document.body.querySelector('[role="alert"]')?.textContent).toContain('结束时间不能早于开始时间')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper.findAll('.mp-date-panel__endpoint-tab')[1].trigger('click')
    await cell('25').trigger('click')
    await flushPromises()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper
      .findAll('button')
      .find((button) => button.text() === '确认')!
      .trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['2025-01-20 09:00', '2025-01-25 18:00']])
    wrapper.unmount()
  })
})
