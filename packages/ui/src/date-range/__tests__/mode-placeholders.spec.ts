import { nextTick } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, it } from 'vitest'
import DateRange from '..'
import DatePanelContent from '../../date/presentation/DatePanelContent.vue'
import Locale from '../../locale'
import enUS from '../../locale/en-US'
import zhCN from '../../locale/zh-CN'
import DateRangePicker from '../DateRangePicker.vue'

const Surface = { template: '<div><slot /><slot name="content" /></div>' }
const stubs = { MpTrigger: Surface, Dialog: Surface, teleport: true }
Locale.add('en-US', enUS)
Locale.add('zh-CN', zhCN)
afterEach(() => Locale.use('zh-CN'))

for (const editMode of ['standalone', 'direct', 'popup'] as const) {
  for (const showTime of [false, true]) {
    it(`${editMode} time=${showTime} shows endpoint prompts and preserves drafts when changing modes`, async () => {
      const wrapper = mount(editMode === 'standalone' ? DateRangePicker : DateRange, {
        props: {
          rangeGrouping: 'endpoint',
          modelValue: [],
          showTime,
          disableConfirm: false,
          defaultPickerValue: showTime ? ['2026-10-01 00:00:00', '2026-11-01 00:00:00'] : ['2026-10-01', '2026-11-01'],
          ...(editMode === 'standalone' ? {} : { editMode, open: true }),
        },
        global: { stubs },
      })
      try {
        await flushPromises()
        const endpointTabs = () => wrapper.findAll('.mp-date-panel__endpoint-tab').map((part) => part.text())
        expect(endpointTabs()).toEqual(['开始', '结束'])
        expect(wrapper.find('.mp-date-range-picker__summaries').exists()).toBe(false)
        expect(wrapper.getComponent(DatePanelContent).text()).not.toContain('—')
        const choose = wrapper.get('button[aria-label="2026-10-20"]')
        await choose.trigger('click')
        const draft = wrapper.getComponent(DatePanelContent).props('value') as string[]
        expect((draft[0] ?? '').slice(0, 10)).toBe('2026-10-20')
        expect(draft[1]).toBeFalsy()
        for (const mode of ['picker', 'scroll'] as const) {
          await wrapper.setProps({ interactiveMode: mode })
          await flushPromises()
          expect(wrapper.find('.mp-date-range-picker__date-wheel').exists()).toBe(mode === 'picker')
          expect(wrapper.find('.mp-calendar-viewport').exists()).toBe(mode === 'scroll')
          const current = wrapper.getComponent(DatePanelContent).props('value') as string[]
          expect(current[0]).toBe(draft[0])
          expect(current[1]).toBe(draft[0])
          expect(endpointTabs()).toEqual(['开始', '结束'])
          expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        }
      } finally {
        wrapper.unmount()
      }
    })
  }
}

it('translates top endpoint tabs when the locale changes', async () => {
  const wrapper = mount(DateRangePicker, { props: { rangeGrouping: 'endpoint', modelValue: [], showTime: true } })
  try {
    Locale.use('en-US')
    await nextTick()
    expect(wrapper.findAll('.mp-date-panel__endpoint-tab').map((part) => part.text())).toEqual(['Start', 'End'])
    expect(wrapper.find('.mp-date-range-picker__summaries').exists()).toBe(false)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  } finally {
    wrapper.unmount()
  }
})
