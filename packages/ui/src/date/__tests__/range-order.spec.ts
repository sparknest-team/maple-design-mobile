import { defineComponent } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DateRange from '../../date-range'
import DateRangePicker from '../../date-range/DateRangePicker.vue'
import Message from '../../message'
import DatePicker from '../DatePicker.vue'
import { rangeControls } from './range-controls'

const Surface = defineComponent({ template: '<div><slot /><slot name="content" /></div>' })
const global = { stubs: { MpTrigger: Surface, Dialog: Surface, Popup: Surface, teleport: true } }
const wrappers: ReturnType<typeof mount>[] = []
afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount())
  Message.clear()
  vi.useRealTimers()
})
function freeze() {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date(2026, 9, 22, 10, 45, 12))
}
const action = (wrapper: ReturnType<typeof mount>, label: string) =>
  wrapper.findAll('button').find((button) => button.text() === label)!
const findMessageAlert = (wrapper?: ReturnType<typeof mount>) => {
  const alerts = [
    ...document.body.querySelectorAll<HTMLElement>('.mp-message [role="alert"], .mp-message-list [role="alert"]'),
    ...(wrapper?.element.querySelectorAll<HTMLElement>('.mp-message [role="alert"], .mp-message-list [role="alert"]') ??
      []),
  ]
  return alerts.at(-1) ?? null
}

for (const mode of ['standalone', 'direct', 'popup'] as const) {
  it(`${mode} showTime=false never renders Now even when showNowButton is explicitly true`, async () => {
    freeze()
    const wrapper = mount(mode === 'standalone' ? DateRangePicker : DateRange, {
      props: {
        rangeGrouping: 'endpoint',
        showNowButton: true,
        modelValue: ['2026-10-20', '2026-10-21'],
        showTime: false,
        ...(mode === 'standalone' ? {} : { editMode: mode, ...(mode === 'direct' ? { open: true } : {}) }),
      },
      global,
    })
    wrappers.push(wrapper)
    if (mode === 'popup') {
      await wrapper.get('[aria-haspopup=dialog]:not(:disabled):not([aria-disabled=true])').trigger('click')
    }
    expect(wrapper.findAll('button').some((button) => button.text() === '此刻')).toBe(false)
  })

  for (const disableConfirm of [false, true]) {
    it(`${mode} showTime=true disableConfirm=${disableConfirm} stages reversed Now time with Message toast and repairs the active endpoint`, async () => {
      freeze()
      const initial = ['2026-10-22 09:30:00', '2026-10-22 10:00:00']
      const current = '2026-10-22 10:45:12'
      const wrapper = mount(mode === 'standalone' ? DateRangePicker : DateRange, {
        props: {
          rangeGrouping: 'endpoint',
          modelValue: initial,
          showTime: true,
          disableConfirm,
          ...(mode === 'standalone' ? {} : { editMode: mode, ...(mode === 'direct' ? { open: true } : {}) }),
        },
        global,
      })
      wrappers.push(wrapper)
      if (mode === 'popup') {
        await wrapper.get('[aria-haspopup=dialog]:not(:disabled):not([aria-disabled=true])').trigger('click')
      }
      expect(action(wrapper, '此刻').attributes('disabled')).toBeUndefined()
      await action(wrapper, '此刻').trigger('click')
      await flushPromises()
      expect(wrapper.emitted('select')?.at(-1)?.[0]).toEqual([current, initial[1]])
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(findMessageAlert(wrapper)?.textContent).toContain('结束时间不能早于开始时间')
      expect(wrapper.find('.mp-date-panel__order-error').exists()).toBe(false)
      expect(wrapper.find('.mp-field-presentation__error').exists()).toBe(false)
      expect(action(wrapper, '确认').attributes('disabled')).toBeDefined()
      await action(wrapper, '确认').trigger('click')
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      // Endpoint switching must retain the invalid draft rather than restore the old start.
      await rangeControls(wrapper)[1].trigger('click')
      await action(wrapper, '此刻').trigger('click')
      await flushPromises()
      expect(wrapper.emitted('select')?.at(-1)?.[0]).toEqual([current, current])
      expect(action(wrapper, '确认').attributes('disabled')).toBeUndefined()
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      await action(wrapper, '确认').trigger('click')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')).toEqual([[[current, current]]])
      if (mode !== 'standalone') {
        expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
      }
    })
  }
}

describe('endpoint-only range edits', () => {
  it('hides Now on legacy date-only calendar range and validates time Now when showTime is enabled', async () => {
    freeze()
    const dateOnly = mount(DatePicker, {
      props: { range: true, showNowButton: true, modelValue: ['2026-10-20', '2026-10-21'] },
    })
    wrappers.push(dateOnly)
    expect(dateOnly.findAll('button').some((button) => button.text() === '此刻')).toBe(false)

    const wrapper = mount(DatePicker, {
      props: {
        range: true,
        showTime: true,
        modelValue: ['2026-10-22 09:30:00', '2026-10-22 10:00:00'],
      },
    })
    wrappers.push(wrapper)
    await action(wrapper, '此刻').trigger('click')
    await flushPromises()
    expect(wrapper.emitted('select')?.at(-1)?.[0]).toEqual(['2026-10-22 10:45:12', '2026-10-22 10:00:00'])
    expect(findMessageAlert(wrapper)).not.toBeNull()
    expect(action(wrapper, '确认').attributes('disabled')).toBeDefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })
  it.each(['standalone', 'direct', 'popup'] as const)(
    '%s Now edits the unlocked end time without moving the locked start or changing the end date',
    async (mode) => {
      freeze()
      const wrapper = mount(mode === 'standalone' ? DateRangePicker : DateRange, {
        props: {
          modelValue: ['2026-10-23 11:30:00', '2026-10-23 18:00:00'],
          showTime: true,
          disabled: [true, false],
          disableConfirm: false,
          ...(mode === 'standalone' ? {} : { editMode: mode, ...(mode === 'direct' ? { open: true } : {}) }),
        },
        global,
      })
      wrappers.push(wrapper)
      if (mode === 'popup') {
        await wrapper.get('[aria-haspopup=dialog]:not(:disabled):not([aria-disabled=true])').trigger('click')
      }
      expect(action(wrapper, '此刻').attributes('disabled')).toBeUndefined()
      await action(wrapper, '此刻').trigger('click')
      await flushPromises()
      expect(wrapper.emitted('select')?.at(-1)?.[0]).toEqual(['2026-10-23 11:30:00', '2026-10-23 10:45:12'])
      expect(findMessageAlert(wrapper)?.textContent).toContain('结束时间不能早于开始时间')
      expect(action(wrapper, '确认').attributes('disabled')).toBeDefined()
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    },
  )
  it.each([
    { max: '2026-10-20 10:00:00' },
    { disabledTime: () => ({ disabledHours: () => [10] }) },
    { disabledDate: (_date: Date, side: string) => side === 'start' },
  ])('does not bypass endpoint rules or exchange a locked endpoint: %j', async (options) => {
    freeze()
    const wrapper = mount(DateRangePicker, {
      props: {
        rangeGrouping: 'endpoint',
        modelValue: ['2026-10-20 09:30:00', '2026-10-21 18:00:00'],
        showTime: true,
        ...options,
      },
    })
    wrappers.push(wrapper)
    expect(action(wrapper, '此刻').attributes('disabled')).toBeDefined()
    await action(wrapper, '此刻').trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()
  })
})

it('cancels a reversed Now draft and restores the committed range on reopen', async () => {
  freeze()
  const initial = ['2026-10-22 09:30:00', '2026-10-22 10:00:00']
  const wrapper = mount(DateRange, {
    props: { rangeGrouping: 'endpoint', editMode: 'popup', modelValue: initial, showTime: true },
    global,
  })
  wrappers.push(wrapper)
  await wrapper.get('[aria-haspopup=dialog]:not(:disabled):not([aria-disabled=true])').trigger('click')
  await action(wrapper, '此刻').trigger('click')
  await flushPromises()
  expect(findMessageAlert(wrapper)).not.toBeNull()
  await wrapper.get('.mp-field-presentation__close').trigger('click')
  await flushPromises()
  expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  await wrapper.get('[aria-haspopup=dialog]:not(:disabled):not([aria-disabled=true])').trigger('click')
  expect(wrapper.find('.mp-date-range-picker__summaries').exists()).toBe(false)
  expect(wrapper.findAll('.mp-date-panel__endpoint-tab')).toHaveLength(2)
  expect(wrapper.find('.mp-date-range-picker__floating-time').exists()).toBe(true)
  expect(action(wrapper, '确认').attributes('disabled')).toBeUndefined()
})
