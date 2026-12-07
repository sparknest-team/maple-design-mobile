import { flushPromises, mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import TimeRange, { TimeRangePicker } from '..'

it('switches between editing one endpoint and both time lists without committing', async () => {
  const panel = mount(TimeRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: ['09:10:20', '18:30:40'],
    },
  })
  try {
    const columns = () => panel.findAll('[role=listbox]')
    const headers = panel.findAll('.mp-time-range-picker__endpoint')
    expect(headers.map((button) => button.text())).toEqual(['09:10:20', '18:30:40'])
    expect(headers.map((button) => button.attributes('aria-description'))).toEqual(['开始时间', '结束时间'])
    expect(columns()).toHaveLength(3)
    await panel.findAll('.mp-time-range-picker__endpoint')[1].trigger('click')
    expect(panel.findAll('.mp-time-range-picker__endpoint')[1].attributes('aria-pressed')).toBe('true')
    await panel.setProps({ rangeGrouping: 'part' })
    expect(columns()).toHaveLength(6)
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it('forwards grouping from the direct field into the open panel', async () => {
  const field = mount(TimeRange, {
    props: { editMode: 'direct', rangeGrouping: 'endpoint', popupContainer: false, open: true },
  })
  try {
    await field.get('[aria-haspopup=dialog]').trigger('click')
    await flushPromises()
    expect(field.findAll('[role=listbox]')).toHaveLength(3)
    await field.setProps({ rangeGrouping: 'part' })
    expect(field.findAll('[role=listbox]')).toHaveLength(6)
  } finally {
    field.unmount()
  }
})
