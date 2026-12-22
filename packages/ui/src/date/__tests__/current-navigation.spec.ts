import { defineComponent } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import DateRange from '../../date-range'
import DateRangePicker from '../../date-range/DateRangePicker.vue'
import Picker from '../../picker/Picker.vue'
import DatePicker from '../DatePicker.vue'
import DateField from '../index'
import { rangeControls } from './range-controls'

const Surface = defineComponent({ template: '<div><slot /><slot name="content" /></div>' })
const global = { stubs: { MpTrigger: Surface, MpPopup: Surface, teleport: true } }
const wrappers: ReturnType<typeof mount>[] = []
afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount())
  vi.useRealTimers()
})
const action = (wrapper: ReturnType<typeof mount>, label: string) =>
  wrapper.findAll('button').find((button) => button.text() === label)!

for (const mode of ['standalone', 'direct', 'popup'] as const) {
  for (const showTime of [false, true]) {
    for (const range of [false, true]) {
      for (const endpoint of range ? [0, 1] : [0]) {
        it(`${mode} time=${showTime} range=${range} end=${endpoint} Now reveals the current month and preserves paging`, async () => {
          vi.useFakeTimers({ toFake: ['Date'] })
          vi.setSystemTime(new Date(2026, 9, 23, 12, 45, 12))
          const suffix = showTime ? ' 09:30:00' : ''
          const initial = range ? [`2026-09-19${suffix}`, `2026-11-25${suffix}`] : `2026-09-19${suffix}`
          const wrapper = mount(
            mode === 'standalone' ? (range ? DateRangePicker : DatePicker) : range ? DateRange : DateField,
            {
              props: {
                ...(range ? { rangeGrouping: 'endpoint' as const, showNowButton: true } : {}),
                interactiveMode: 'page',
                modelValue: initial,
                showTime,
                disableConfirm: false,
                ...(mode === 'standalone'
                  ? {}
                  : { editMode: mode, popupContainer: false, ...(mode === 'direct' ? { open: true } : {}) }),
              },
              global,
            },
          )
          wrappers.push(wrapper)
          if (mode === 'popup') {
            await wrapper.get('[aria-haspopup=dialog]').trigger('click')
          }
          await flushPromises()
          if (range && !showTime) {
            expect(wrapper.findAll('button').some((button) => button.text() === '此刻')).toBe(false)
            return
          }
          if (range) {
            await rangeControls(wrapper)[endpoint].trigger('click')
          }
          await action(wrapper, '此刻').trigger('click')
          await flushPromises()
          const title = () => wrapper.get('.mp-calendar-grid__header-label').text()
          const expectedMonth = range ? (endpoint === 0 ? '2026-09' : '2026-11') : '2026-10'
          const nextMonth = range ? (endpoint === 0 ? '2026-10' : '2026-12') : '2026-11'
          expect(title()).toBe(expectedMonth)
          expect(wrapper.emitted('update:modelValue')).toBeUndefined()
          const selected = wrapper.emitted('select')?.at(-1)?.[0]
          const now = range
            ? `${endpoint === 0 ? '2026-09-19' : '2026-11-25'} 12:45:12`
            : showTime
              ? '2026-10-23 12:45:12'
              : '2026-10-23'
          expect(range ? (selected as string[])[endpoint] : selected).toBe(now)
          if (range) {
            expect((selected as string[])[endpoint ^ 1]).toBe((initial as string[])[endpoint ^ 1])
          }
          await wrapper.findAll('.mp-date-picker-header__arrow')[2].trigger('click')
          expect(title()).toBe(nextMonth)
          await wrapper.findAll('.mp-date-picker-header__arrow')[1].trigger('click')
          expect(title()).toBe(expectedMonth)
          await wrapper.get('.mp-calendar-grid__header-label').trigger('click')
          expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(true)
          const headerPicker = wrapper.get('.mp-calendar-grid__header-popover').findComponent(Picker)
          headerPicker.vm.$emit('change', nextMonth.split('-'))
          await flushPromises()
          expect(title()).toBe(nextMonth)
          headerPicker.vm.$emit('change', expectedMonth.split('-'))
          await flushPromises()
          expect(title()).toBe(expectedMonth)
          expect(wrapper.emitted('select')).toHaveLength(1)
          expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        })
      }
    }
  }
}

it('does not restore September after clicking Now from an October shortcut preview', async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date(2026, 9, 23, 12, 45, 12))
  const wrapper = mount(DatePicker, {
    attachTo: document.body,
    props: {
      interactiveMode: 'page',
      modelValue: '2026-09-19',
      disableConfirm: false,
      shortcuts: [{ label: '本月', value: '2026-10-01' }],
    },
  })
  wrappers.push(wrapper)
  await wrapper.get('.mp-date-panel__mode-button--quick').trigger('click')
  await flushPromises()
  wrapper.get('.mp-date-range-quick-panel__item').element.dispatchEvent(new MouseEvent('mouseenter'))
  await flushPromises()
  await action(wrapper, '此刻').trigger('click')
  await flushPromises()
  expect(wrapper.get('.mp-date-picker-header__value').text()).toBe('2026-10')
  expect(wrapper.emitted('select')?.at(-1)?.[0]).toBe('2026-10-23')
  expect(wrapper.emitted('update:modelValue')).toBeUndefined()
})
