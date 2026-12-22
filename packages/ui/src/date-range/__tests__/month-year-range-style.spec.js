import { flushPromises, mount } from '@vue/test-utils'
import { afterAll, beforeAll, expect, test, vi } from 'vitest'
import DatePanel from '../../date/DatePanel.vue'
import { rangeRendererKey } from '../../date/range-renderer'
import Picker from '../../picker/Picker.vue'
import RangeContent from '../presentation/RangeContent.vue'

const scrollDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
beforeAll(() => Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: vi.fn() }))
afterAll(() => {
  if (scrollDescriptor) {
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollDescriptor)
  } else {
    delete HTMLElement.prototype.scrollIntoView
  }
})

for (const type of ['month', 'year']) {
  const initial = type === 'month' ? ['2026-03', '2026-06'] : ['2024', '2026']
  const format = type === 'month' ? 'YYYY-MM' : 'YYYY'
  async function fixture(extra = {}) {
    const wrapper = mount(DatePanel, {
      global: { provide: { [rangeRendererKey]: RangeContent } },
      props: {
        range: true,
        options: {
          rangeGrouping: 'endpoint',
          type,
          modelValue: [],
          pickerValue: initial,
          valueFormat: format,
          disableConfirm: true,
          ...extra,
        },
      },
    })
    await flushPromises()
    const picker = () => wrapper.getComponent(Picker)
    const optionValue = (value) => (type === 'month' ? String(value).padStart(2, '0') : String(value))
    const choose = async (value) => {
      if (picker().props('disabled')) {
        return
      }
      const cols = picker().props('columns')
      const colIndex = type === 'month' ? 1 : 0
      const targetVal = optionValue(value)
      if (!cols[colIndex]?.some((opt) => String(opt.value) === targetVal && !opt.disabled)) {
        return
      }
      const next = type === 'month' ? ['2026', targetVal] : [targetVal]
      picker().vm.$emit('change', next)
      await flushPromises()
    }
    return { wrapper, picker, choose }
  }

  for (const reverse of [false, true]) {
    test(`${type} ${reverse ? 'reverse' : 'forward'} endpoint wheel edits active endpoint and warns when reversed`, async () => {
      const f = await fixture()
      try {
        const a = type === 'month' ? 6 : 2026
        const b = type === 'month' ? 8 : 2028
        await f.choose(reverse ? b : a)
        await f.wrapper.findAll('.mp-date-panel__endpoint-tab')[1].trigger('click')
        await flushPromises()
        await f.choose(reverse ? a : b)
        const candidate = f.wrapper.emitted('select').at(-1)[0]
        const expected = type === 'month' ? ['2026-06', '2026-08'] : ['2026', '2028']
        expect(candidate).toEqual(reverse ? expected.reverse() : expected)
        expect(Boolean(document.body.querySelector('[role="alert"], .mp-message'))).toBe(reverse)
        if (reverse) {
          expect(f.wrapper.emitted('update:modelValue')).toBeUndefined()
        } else {
          expect(f.wrapper.emitted('update:modelValue').at(-1)[0]).toEqual(expected)
        }
      } finally {
        f.wrapper.unmount()
        document.body.innerHTML = ''
      }
    })
  }

  for (const restriction of ['disabled', 'readonly']) {
    test(`${type} ${restriction} disables the wheel and blocks changes`, async () => {
      const f = await fixture({ [restriction]: true })
      try {
        expect(f.picker().props('disabled')).toBe(true)
        await f.choose(type === 'month' ? 8 : 2028)
        expect(f.wrapper.emitted('select')).toBeUndefined()
        expect(f.wrapper.emitted('update:modelValue')).toBeUndefined()
      } finally {
        f.wrapper.unmount()
      }
    })
  }

  test(`${type} excludes disabledDate options from the endpoint wheel`, async () => {
    const f = await fixture({
      disabledDate: (date) => (type === 'month' ? date.getMonth() === 7 : date.getFullYear() === 2028),
    })
    try {
      const colIndex = type === 'month' ? 1 : 0
      const banned = type === 'month' ? '08' : '2028'
      expect(
        f
          .picker()
          .props('columns')
          [colIndex].map((opt) => opt.value),
      ).not.toContain(banned)
      await f.choose(type === 'month' ? 8 : 2028)
      expect(f.wrapper.emitted('select')).toBeUndefined()
    } finally {
      f.wrapper.unmount()
    }
  })
}
