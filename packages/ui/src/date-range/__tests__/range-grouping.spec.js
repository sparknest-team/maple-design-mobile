import { flushPromises, mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import DateRange, { DateRangePicker } from '..'
import Picker from '../../picker/Picker.vue'

it.each(['endpoint', 'part', undefined])('edits dates with %s grouping', async (grouping) => {
  const panel = mount(DateRangePicker, {
    props: {
      rangeGrouping: grouping,
      disableConfirm: false,
      valueFormat: 'YYYY-MM-DD',
      modelValue: ['2026-10-20', '2026-10-25'],
    },
  })
  try {
    const day = (n) => panel.get(`button[aria-label="2026-10-${String(n).padStart(2, '0')}"]`)
    expect(panel.findAll('.mp-date-panel__endpoint-tab')).toHaveLength(grouping === 'endpoint' ? 2 : 0)
    await day(24).trigger('click')
    if (grouping !== 'endpoint') {
      expect(panel.emitted('select').at(-1)[0].filter(Boolean)).toEqual(['2026-10-24'])
      await day(21).trigger('click')
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10-21', '2026-10-24'])
    } else {
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10-24', '2026-10-25'])
      await panel.findAll('.mp-date-panel__endpoint-tab')[1].trigger('click')
      await day(26).trigger('click')
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10-24', '2026-10-26'])
    }
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it('forwards grouping from the direct field into the open panel', async () => {
  const field = mount(DateRange, {
    props: { editMode: 'direct', rangeGrouping: 'endpoint', popupContainer: false, open: true },
  })
  try {
    await field.get('[aria-haspopup=dialog]').trigger('click')
    await flushPromises()
    expect(field.findAll('.mp-date-panel__endpoint-tab')).toHaveLength(2)
    await field.setProps({ rangeGrouping: 'part' })
    expect(field.find('.mp-date-range-picker--by-part').exists()).toBe(true)
  } finally {
    field.unmount()
  }
})

it.each(['endpoint', 'part', undefined])('edits quarters with %s grouping via picker wheels', async (grouping) => {
  const panel = mount(DateRangePicker, {
    props: {
      type: 'quarter',
      rangeGrouping: grouping,
      disableConfirm: false,
      modelValue: ['2026-01', '2026-07'],
      defaultPickerValue: ['2026-01', '2027-01'],
    },
  })
  try {
    const picker = panel.getComponent(Picker)
    const columns = picker.props('columns')
    expect(columns).toHaveLength(grouping === 'endpoint' ? 2 : 4)
    expect(columns[1].map((opt) => opt.text)).toEqual(['Q1', 'Q2', 'Q3', 'Q4'])
    const endpoints = panel.findAll('.mp-date-panel__endpoint-tab')
    expect(endpoints).toHaveLength(grouping === 'endpoint' ? 2 : 0)
    if (grouping === 'endpoint') {
      picker.vm.$emit('change', ['2026', '10'])
      await panel.vm.$nextTick()
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10', '2026-07'])
      expect(endpoints[0].attributes('aria-pressed')).toBe('true')
    } else {
      picker.vm.$emit('change', ['2026', '04', '2026', '07'])
      await panel.vm.$nextTick()
      picker.vm.$emit('change', ['2026', '04', '2026', '10'])
      await panel.vm.$nextTick()
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-04', '2026-10'])
    }
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it('selects quarters across years on paired picker wheels without committing before confirm', async () => {
  const panel = mount(DateRangePicker, {
    props: {
      type: 'quarter',
      rangeGrouping: 'part',
      disableConfirm: false,
      defaultPickerValue: ['2026-01', '2027-01'],
    },
  })
  try {
    const picker = panel.getComponent(Picker)
    picker.vm.$emit('change', ['2026', '10', '2027', '01'])
    await panel.vm.$nextTick()
    expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10', '2027-01'])
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})
