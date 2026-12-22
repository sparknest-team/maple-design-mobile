import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import DateRange from '..'
import { rangeControls } from '../../date/__tests__/range-controls'
import Picker from '../../picker/Picker.vue'
import DateRangePicker from '../DateRangePicker.vue'

const Surface = { template: '<div><slot /><slot name="content" /></div>' }
const stubs = { MpTrigger: Surface, Dialog: Surface, teleport: true }

for (const editMode of ['standalone', 'direct', 'popup'] as const) {
  for (const useSeconds of [false, true]) {
    it(`${editMode} datetime range navigates years, months and arrows without selecting (seconds=${useSeconds})`, async () => {
      const suffix = useSeconds ? ':00' : ''
      const wrapper = mount(editMode === 'standalone' ? DateRangePicker : DateRange, {
        props: {
          rangeGrouping: 'endpoint',
          interactiveMode: 'page',
          modelValue: [`2026-10-19 09:30${suffix}`, `2026-10-25 18:00${suffix}`],
          showTime: true,
          timeFields: useSeconds ? ['hour', 'minute', 'second'] : ['hour', 'minute'],
          format: useSeconds ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD HH:mm',
          valueFormat: useSeconds ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD HH:mm',
          disableConfirm: false,
          ...(editMode === 'standalone' ? {} : { editMode, open: true }),
        },
        global: { stubs },
      })
      const header = () => wrapper.get('.mp-calendar-grid__header-label')
      try {
        await wrapper.get('.mp-calendar-grid__header-label').trigger('click')
        expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(true)
        const headerPicker = wrapper.get('.mp-calendar-grid__header-popover').findComponent(Picker)
        headerPicker.vm.$emit('change', ['2027', '03'])
        await nextTick()
        expect(header().text()).toBe('2027-03')
        await wrapper.get('.mp-calendar-grid__header-label').trigger('click')
        expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(false)
        await wrapper.get('[aria-label="下一月"]').trigger('click')
        expect(header().text()).toBe('2027-04')
        await wrapper.get('[aria-label="上一月"]').trigger('click')
        expect(header().text()).toBe('2027-03')
        await rangeControls(wrapper)[1].trigger('click')
        expect(header().text()).toBe('2026-10')
        await wrapper.get('[aria-label="上一月"]').trigger('click')
        expect(header().text()).toBe('2026-09')
        expect(wrapper.emitted('select')).toBeUndefined()
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      } finally {
        wrapper.unmount()
      }
    })
  }
}

describe('controlled datetime range viewport', () => {
  it.each([false, true])(
    'uses datetime viewport payloads and restores rejected navigation (seconds=%s)',
    async (useSeconds) => {
      const suffix = useSeconds ? ':00' : ''
      const viewport = [`2026-10-01 00:00${suffix}`, `2026-11-01 00:00${suffix}`]
      const candidate = [`2026-11-01 00:00${suffix}`, `2026-12-01 00:00${suffix}`]
      const wrapper = mount(DateRangePicker, {
        props: {
          rangeGrouping: 'endpoint',
          interactiveMode: 'page',
          showTime: true,
          timeFields: useSeconds ? ['hour', 'minute', 'second'] : ['hour', 'minute'],
          format: useSeconds ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD HH:mm',
          valueFormat: useSeconds ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD HH:mm',
          pickerValue: viewport,
          modelValue: [`2026-10-19 09:30${suffix}`, `2026-10-25 18:00${suffix}`],
        },
      })
      try {
        await wrapper.get('[aria-label="下一月"]').trigger('click')
        await nextTick()
        expect(wrapper.emitted('update:pickerValue')?.[0]).toEqual([candidate])
        expect(wrapper.get('.mp-date-picker-header__value').text()).toBe('2026-10')
        await wrapper.setProps({ pickerValue: candidate })
        expect(wrapper.get('.mp-date-picker-header__value').text()).toBe('2026-11')
        expect(wrapper.emitted('select')).toBeUndefined()
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      } finally {
        wrapper.unmount()
      }
    },
  )
})
