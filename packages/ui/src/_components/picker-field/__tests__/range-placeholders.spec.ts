import { h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import DateRange from '../../../date-range'
import Form from '../../../form/Form.vue'
import FormItem from '../../../form/FormItem.vue'
import TimeRange from '../../../time-range'

it.each([DateRange, TimeRange])(
  'updates both endpoint placeholders and preserves shared field attributes',
  async (Component) => {
    const wrapper = mount(Component as typeof DateRange, {
      props: { editMode: 'direct', inputEditable: true, placeholder: ['Departure', 'Arrival'] },
      attrs: { 'aria-describedby': 'help' },
    })
    try {
      const inputs = () => wrapper.findAll('input')
      expect(inputs().map((input) => input.attributes('placeholder'))).toEqual(['Departure', 'Arrival'])
      expect(inputs().map((input) => input.attributes('aria-describedby'))).toEqual(['help', 'help'])
      await wrapper.setProps({ placeholder: ['From', 'To'] })
      expect(inputs().map((input) => input.attributes('placeholder'))).toEqual(['From', 'To'])
    } finally {
      wrapper.unmount()
    }
  },
)

it.each([DateRange, TimeRange])(
  'associates both endpoints with the shared hint and validation error',
  async (Component) => {
    const wrapper = mount(Form, {
      props: { model: { period: [] }, editMode: 'direct' },
      slots: {
        default: () =>
          h(FormItem, { field: 'period', label: 'Period' }, () =>
            h(Component as typeof DateRange, { inputEditable: true, 'aria-describedby': 'hint' }),
          ),
      },
    })
    try {
      wrapper.vm.setFields({ period: { message: 'Invalid period' } })
      await nextTick()
      const errorId = wrapper.get('[role="alert"]').element.closest('[id]')?.id
      expect(errorId).toBeTruthy()
      expect(wrapper.findAll('input').map((input) => input.attributes('aria-describedby')?.split(' '))).toEqual([
        ['hint', errorId],
        ['hint', errorId],
      ])
    } finally {
      wrapper.unmount()
    }
  },
)
