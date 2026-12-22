import { defineComponent, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import DateRange, { DateRangePicker } from '../../date-range'
import Picker from '../../picker/Picker.vue'
import DateInput, { DatePicker } from '../index'

const Surface = defineComponent({ template: '<div><slot /><slot name="content" /></div>' })
const wrappers: ReturnType<typeof mount>[] = []
const scrollDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
beforeAll(() => Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: vi.fn() }))
afterAll(() => {
  if (scrollDescriptor) {
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollDescriptor)
  } else {
    Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView')
  }
})
afterEach(() => wrappers.splice(0).forEach((wrapper) => wrapper.unmount()))
describe('calendar dynamic navigation limits', () => {
  for (const type of ['date', 'month', 'year'] as const) {
    for (const field of [false, true]) {
      for (const range of [false, true]) {
        it(`restores only the released side (type=${type}, field=${field}, range=${range})`, async () => {
          const global = { stubs: { Trigger: Surface, MpTrigger: Surface, teleport: true } }
          const common = {
            type,
            interactiveMode: 'page' as const,
            valueFormat: 'YYYY-MM-DD',
            min: '2025-02-01',
            max: '2025-02-28',
          }
          const wrapper = field
            ? range
              ? mount(DateRange, {
                  props: {
                    defaultOpen: true,
                    ...common,
                    editMode: 'direct',
                    modelValue: ['2025-02-12', '2025-02-15'],
                  },
                  global,
                })
              : mount(DateInput, {
                  props: {
                    defaultOpen: true,
                    ...common,
                    editMode: 'direct',
                    modelValue: '2025-02-12',
                  },
                  global,
                })
            : range
              ? mount(DateRangePicker, {
                  props: { ...common, modelValue: ['2025-02-12', '2025-02-15'] },
                  global,
                })
              : mount(DatePicker, { props: { ...common, modelValue: '2025-02-12' }, global })
          wrappers.push(wrapper)
          await nextTick()
          if (type === 'date') {
            const buttons = () => wrapper.findAll('.mp-date-picker-header__arrow')
            const states = () => buttons().map((button) => button.attributes('disabled') !== undefined)
            const pair = (left: boolean, right: boolean) => [left, left, right, right]
            expect(states()).toEqual(pair(true, true))
            await wrapper.setProps({ max: undefined })
            expect(states()).toEqual(pair(true, false))
            await wrapper.setProps({ min: undefined })
            expect(states()).toEqual(pair(false, false))
            await wrapper.setProps({ min: common.min, max: common.max })
            expect(states()).toEqual(pair(true, true))
            await wrapper.setProps({ min: undefined })
            expect(states()).toEqual(pair(false, true))
          } else {
            const boundsState = () => {
              const cols = wrapper.findComponent(Picker).props('columns') as { value: string | number }[][]
              const years = cols[0].map((item) => String(item.value))
              if (type === 'year') {
                return [!years.includes('2024'), !years.includes('2026')]
              }
              const months = cols[1].map((item) => String(item.value))
              return [
                !years.includes('2024') && !months.includes('01'),
                !years.includes('2026') && !months.includes('03'),
              ]
            }
            expect(boundsState()).toEqual([true, true])
            await wrapper.setProps({ max: undefined })
            expect(boundsState()).toEqual([true, false])
            await wrapper.setProps({ min: undefined })
            expect(boundsState()).toEqual([false, false])
            await wrapper.setProps({ min: common.min, max: common.max })
            expect(boundsState()).toEqual([true, true])
            await wrapper.setProps({ min: undefined })
            expect(boundsState()).toEqual([false, true])
          }
          expect(wrapper.emitted('update:modelValue')).toBeUndefined()
          expect(wrapper.emitted('select')).toBeUndefined()
          expect(wrapper.emitted('change')).toBeUndefined()
          expect(wrapper.emitted('update:pickerValue')).toBeUndefined()
        })
      }
    }
  }
})
