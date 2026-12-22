import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import CalendarContent from '../../date/presentation/CalendarContent.vue'
import CalendarGrid from '../../date/presentation/CalendarGrid.vue'
import { dateRangeCalendarOptions } from '../calendar-options'
import DateRangePicker from '../DateRangePicker.vue'
import RangeContent from '../presentation/RangeContent.vue'

describe('range calendar appearance boundary', () => {
  it('keeps only supported appearance keys for untyped callers', () => {
    const onUpdate = () => undefined
    expect(
      dateRangeCalendarOptions({
        hint: '设备',
        color: 'red',
        titleColor: 'blue',
        buttonElevation: 2,
        touchable: false,
        abbreviation: false,
        showCurrent: false,
        pickerValue: '2020-01-01',
        interactiveMode: 'picker',
        presentation: 'picker',
        elevation: 24,
        modelValue: '2020-01-01',
        'onUpdate:modelValue': onUpdate,
      }),
    ).toEqual({ hint: '设备', color: 'red', titleColor: 'blue', buttonElevation: 2, touchable: false })
    expect(dateRangeCalendarOptions()).toEqual({})
  })
  it('updates appearance without transferring range ownership to the child', async () => {
    const wrapper = mount(DateRangePicker, {
      props: {
        type: 'date',
        interactiveMode: 'page',
        abbreviation: false,
        dayStartOfWeek: 1,
        datePickerProps: {
          hint: '设备',
          touchable: false,
          interactiveMode: 'picker',
          presentation: 'picker',
          abbreviation: true,
        } as any,
      },
    })
    const rangeContent = () => wrapper.findAllComponents(RangeContent).at(-1)!
    const grid = () => wrapper.findComponent(CalendarGrid)
    expect(rangeContent().props()).toMatchObject({
      interactiveMode: 'page',
      abbreviation: false,
      dayStartOfWeek: 1,
      elevation: false,
      datePickerProps: { hint: '设备', touchable: false },
    })
    expect(rangeContent().props('datePickerProps')).not.toHaveProperty('interactiveMode')
    expect(rangeContent().props('datePickerProps')).not.toHaveProperty('presentation')
    expect(grid().props()).toMatchObject({
      touchable: false,
      abbreviation: false,
      dayStartOfWeek: 1,
      range: true,
    })
    await wrapper.setProps({ datePickerProps: { hint: '人员', color: 'red' } })
    expect(rangeContent().props('datePickerProps')).toMatchObject({ hint: '人员', color: 'red' })
    expect(grid().props()).toMatchObject({ color: 'red', abbreviation: false })
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()
  })
  it('keeps the first range click across an equal controlled model rerender', async () => {
    const initial = ['2026-09-22', '2026-09-24']
    const wrapper = mount(CalendarContent, {
      props: { modelValue: initial, pickerValue: '2026-09-01', type: 'date', range: true },
    })
    await wrapper.get('button[aria-label="2026-09-10"]').trigger('click')
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('2026-09-10 ~ —')
    await wrapper.setProps({ modelValue: [...initial] })
    expect(wrapper.text()).toContain('2026-09-10 ~ —')
    await wrapper.get('button[aria-label="2026-09-12"]').trigger('click')
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[['2026-09-10']], [['2026-09-10', '2026-09-12']]])
    wrapper.unmount()
  })
})
