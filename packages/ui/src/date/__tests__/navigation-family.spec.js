import { mount } from '@vue/test-utils'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import Date, { DatePicker } from '..'
import DateRange, { DateRangePicker } from '../../date-range'
import Picker from '../../picker/Picker.vue'
import { rangeControls } from './range-controls'

const Surface = { template: '<div><slot /><slot name="content" /></div>' }
const global = { stubs: { MpTrigger: Surface, Dialog: Surface, teleport: true } }
const variants = [
  { name: 'date', type: 'date' },
  {
    name: 'datetime-minute',
    type: 'date',
    showTime: true,
    timeFields: ['hour', 'minute'],
    format: 'YYYY-MM-DD HH:mm',
    valueFormat: 'YYYY-MM-DD HH:mm',
  },
  { name: 'datetime-second', type: 'date', showTime: true },
]
function values(options) {
  const suffix = options.showTime ? (options.valueFormat !== 'YYYY-MM-DD HH:mm' ? ' 09:30:12' : ' 09:30') : ''
  return [`2026-10-19${suffix}`, `2028-02-25${suffix}`]
}
function fixture(range, editMode, options, modelValue = range ? values(options) : values(options)[0]) {
  return mount(editMode === 'standalone' ? (range ? DateRangePicker : DatePicker) : range ? DateRange : Date, {
    props: {
      ...(range ? { rangeGrouping: 'endpoint' } : {}),
      interactiveMode: 'page',
      ...options,
      modelValue,
      disableConfirm: false,
      ...(editMode === 'standalone' ? {} : { editMode, open: true }),
    },
    global,
  })
}
const title = (wrapper) => wrapper.get('.mp-calendar-grid__header-label').text()
async function pageRoundTrip(wrapper) {
  const before = title(wrapper)
  const arrows = () => wrapper.findAll('.mp-date-picker-header__arrow')
  const nextIdx = arrows().length > 2 ? 2 : 1
  const prevIdx = arrows().length > 2 ? 1 : 0
  await arrows()[nextIdx].trigger('click')
  expect(title(wrapper)).not.toBe(before)
  await arrows()[prevIdx].trigger('click')
  expect(title(wrapper)).toBe(before)
}
async function navigate(wrapper) {
  await pageRoundTrip(wrapper)
  await wrapper.get('.mp-calendar-grid__header-label').trigger('click')
  expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(true)
  expect(wrapper.find('.mp-calendar-grid[data-level="date"]').exists()).toBe(true)
  const headerPicker = wrapper.get('.mp-calendar-grid__header-popover').findComponent(Picker)
  headerPicker.vm.$emit('change', ['2027', '03'])
  await wrapper.vm.$nextTick()
  expect(title(wrapper)).toBe('2027-03')
  await wrapper.get('.mp-calendar-grid__header-label').trigger('click')
  expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(false)
  await pageRoundTrip(wrapper)
}

for (const range of [false, true]) {
  for (const editMode of ['standalone', 'direct', 'popup']) {
    for (const { name, ...options } of variants) {
      describe(`${range ? 'range' : 'single'} ${name} ${editMode} navigation`, () => {
        let wrapper
        beforeAll(() => {
          wrapper = fixture(range, editMode, options)
        })
        afterAll(() => {
          wrapper?.unmount()
        })
        const expectPending = () => {
          expect(wrapper.emitted('select')).toBeUndefined()
          expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        }
        it('navigates via header year-month picker without selecting', async () => {
          await navigate(wrapper)
          expectPending()
        })
        if (range) {
          for (const [step, endpoint] of [1, 0, 1].entries()) {
            it(`switches to endpoint ${endpoint} at step ${step + 1} and retains its viewport`, async () => {
              await rangeControls(wrapper)[endpoint].trigger('click')
              const year = endpoint === 0 ? '2026' : '2028'
              expect(title(wrapper)).toBe(`${year}-${endpoint === 0 ? '10' : '02'}`)
              if (options.showTime) {
                await wrapper.get('.mp-date-panel__time-toggle').trigger('click')
                await wrapper.get('.mp-date-panel__time-toggle').trigger('click')
              }
              await navigate(wrapper)
              expectPending()
            })
          }
          it('selects only the current end and retains the pending range', async () => {
            expectPending()
            await wrapper.get('button[data-temporal-cell][aria-label="2027-03-15"]').trigger('click')
            const end = `2027-03-15${options.showTime ? (options.valueFormat !== 'YYYY-MM-DD HH:mm' ? ' 09:30:12' : ' 09:30') : ''}`
            expect(wrapper.emitted('select').at(-1)[0]).toEqual([values(options)[0], end])
            expect(wrapper.emitted('update:modelValue')).toBeUndefined()
          })
        }
      })
    }
  }
}

describe('period types render picker wheels regardless of interactiveMode', () => {
  for (const [type, val, cols] of [
    ['year', '2026', 1],
    ['month', '2026-10', 2],
    ['quarter', '2026-04', 2],
  ]) {
    it(`renders ${cols}-column picker wheel for ${type} even in page mode`, () => {
      const wrapper = mount(DatePicker, {
        props: { type, interactiveMode: 'page', modelValue: val, disableConfirm: false },
      })
      try {
        expect(wrapper.find('.mp-calendar-grid').exists()).toBe(false)
        const picker = wrapper.getComponent(Picker)
        expect(picker.props('columns')).toHaveLength(cols)
        expect(wrapper.emitted('select')).toBeUndefined()
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      } finally {
        wrapper.unmount()
      }
    })
  }
})
