import { flushPromises, mount } from '@vue/test-utils'
import { afterAll, beforeAll, expect, test, vi } from 'vitest'
import DatePanel from '../../date/DatePanel.vue'
import { rangeRendererKey } from '../../date/range-renderer'
import Picker from '../../picker/Picker.vue'
import RangeContent from '../presentation/RangeContent.vue'

const pc = false
const scrollDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: vi.fn() })
})
afterAll(() => {
  if (scrollDescriptor) {
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollDescriptor)
  } else {
    delete HTMLElement.prototype.scrollIntoView
  }
})
const dateCases = [
  ['cross-month', 'date', ['2026-10-29', '2026-11-03'], '2026-11-01', 29, 3, 1],
  ['cross-year', 'date', ['2026-12-29', '2027-01-03'], '2027-01-01', 29, 3, 1],
]
for (const [name, type, values, blocked, start, end, disabled] of dateCases) {
  const format = 'YYYY-MM-DD'
  for (const reverse of [false, true]) {
    test(`${name} ${type} ${reverse ? 'reverse' : 'forward'} pages preserve the draft and allow disabled interior units`, async () => {
      const wrapper = mount(DatePanel, {
        global: { provide: { [rangeRendererKey]: RangeContent } },
        props: {
          range: true,
          options: {
            rangeGrouping: 'endpoint',
            interactiveMode: 'page',
            modelValue: [],
            defaultPickerValue: values,
            type,
            valueFormat: format,
            disableConfirm: false,
            disabledDate: (date) => {
              const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
              return value === blocked
            },
          },
        },
      })
      await flushPromises()
      const cells = () => wrapper.findAll(pc ? '.c-picker-cell-in-view' : '.mp-calendar-grid__cell--in-view')
      const cell = (value) => cells().find((node) => node.text() === String(value))
      const click = async (value) => {
        await cell(value).trigger('click')
        await flushPromises()
      }
      const hover = async (value) => {
        await cell(value).trigger(pc ? 'mouseenter' : 'pointerenter', { pointerType: 'mouse' })
        await flushPromises()
      }
      const page = async (next) => {
        const arrows = wrapper.findAll('.mp-date-picker-header__arrow')
        const button = arrows[next ? 2 : 1]
        await button.trigger('click')
        await flushPromises()
      }
      try {
        if (reverse) {
          await page(true)
        }
        await click(reverse ? end : start)
        const count = wrapper.emitted('select')?.length
        // A preview must not remain after navigation; navigation never publishes a selection.
        await hover(reverse ? end : start)
        await page(!reverse)
        expect(wrapper.findAll(pc ? '.c-picker-cell-hover-in-range' : '[data-range-preview]')).toHaveLength(0)
        expect(wrapper.emitted('select')?.length).toBe(count)
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        if (!reverse) {
          await hover(disabled)
          await click(disabled)
          expect(wrapper.emitted('select')?.length).toBe(count)
        }
        await hover(reverse ? start : end)
        expect(wrapper.emitted('select')?.length).toBe(count)
        // Select the other endpoint without moving the current viewport.
        await wrapper.findAll('.mp-date-panel__endpoint-tab')[1].trigger('click')
        await click(reverse ? start : end)
        expect(wrapper.emitted('select').at(-1)[0]).toEqual(reverse ? [...values].reverse() : values)
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        // Move back to the interior unit after reverse selection; this must preserve the completed range.
        if (reverse) {
          await page(true)
        }
        const middle = cell(disabled)
        expect(middle.attributes('data-in-range')).toBeUndefined()
        expect(middle.attributes('disabled')).toBeDefined()
        // The complete candidate remains confirmable despite its disabled interior unit.
        const confirm = wrapper.findAll('button').find((node) => ['确定', '确认'].includes(node.text()))
        if (reverse) {
          expect(confirm.attributes('disabled')).toBeDefined()
          expect(document.body.querySelector('[role="alert"], .mp-message')).toBeTruthy()
          await confirm.trigger('click')
          expect(wrapper.emitted('update:modelValue')).toBeUndefined()
          return
        }
        expect(confirm.attributes('disabled')).toBeUndefined()
        await confirm.trigger('click')
        await flushPromises()
        expect(wrapper.emitted('confirm').at(-1)[0]).toEqual(values)
        expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual(values)
      } finally {
        wrapper.unmount()
        document.body.innerHTML = ''
      }
    })
  }
}

const wheelPeriodCases = [
  ['cross-year', 'month', ['2026-11', '2027-02'], '2027-01', ['2026', '11'], ['2027', '02'], ['2027', '01']],
  ['cross-century', 'year', ['2098', '2102'], '2100', ['2098'], ['2102'], ['2100']],
]
for (const [name, type, values, blocked, startParts, endParts, disabledParts] of wheelPeriodCases) {
  const format = type === 'month' ? 'YYYY-MM' : 'YYYY'
  for (const reverse of [false, true]) {
    test(`${name} ${type} ${reverse ? 'reverse' : 'forward'} picker wheels preserve the draft and allow disabled interior units`, async () => {
      const wrapper = mount(DatePanel, {
        global: { provide: { [rangeRendererKey]: RangeContent } },
        props: {
          range: true,
          options: {
            rangeGrouping: 'endpoint',
            interactiveMode: 'page',
            modelValue: [],
            defaultPickerValue: values,
            type,
            valueFormat: format,
            disableConfirm: false,
            disabledDate: (date) => {
              const value =
                type === 'month'
                  ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
                  : String(date.getFullYear())
              return value === blocked
            },
          },
        },
      })
      await flushPromises()
      try {
        const picker = () => wrapper.getComponent(Picker)
        picker().vm.$emit('change', reverse ? endParts : startParts)
        await flushPromises()
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()

        await wrapper.findAll('.mp-date-panel__endpoint-tab')[1].trigger('click')
        await flushPromises()

        // Verify disabled interior unit is excluded from wheel options in that year
        if (type === 'month') {
          picker().vm.$emit('change', ['2027', '02'])
          await flushPromises()
          const monthCol = picker()
            .props('columns')[1]
            .map((opt) => String(opt.value))
          expect(monthCol).not.toContain(disabledParts[1])
        } else {
          const yearCol = picker()
            .props('columns')[0]
            .map((opt) => String(opt.value))
          expect(yearCol).not.toContain(disabledParts[0])
        }

        picker().vm.$emit('change', reverse ? startParts : endParts)
        await flushPromises()
        expect(wrapper.emitted('select').at(-1)[0]).toEqual(reverse ? [...values].reverse() : values)
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()

        const confirm = wrapper.findAll('button').find((node) => ['确定', '确认'].includes(node.text()))
        if (reverse) {
          expect(confirm.attributes('disabled')).toBeDefined()
          expect(document.body.querySelector('[role="alert"], .mp-message')).toBeTruthy()
          await confirm.trigger('click')
          expect(wrapper.emitted('update:modelValue')).toBeUndefined()
          return
        }
        expect(confirm.attributes('disabled')).toBeUndefined()
        await confirm.trigger('click')
        await flushPromises()
        expect(wrapper.emitted('confirm').at(-1)[0]).toEqual(values)
        expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual(values)
      } finally {
        wrapper.unmount()
        document.body.innerHTML = ''
      }
    })
  }
}
