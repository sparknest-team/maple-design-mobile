import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import Picker from '../../picker/Picker.vue'
import TimeRangePicker from '../TimeRangePicker.vue'

it('shows both draft times above the paired wheels', async () => {
  const wrapper = mount(TimeRangePicker, { props: { modelValue: ['10:30:00', '11:00:00'] } })
  try {
    expect(wrapper.findAll('.mp-time-range-picker__captions dd').map((value) => value.text())).toEqual([
      '10:30:00',
      '11:00:00',
    ])
    const captions = wrapper.get('.mp-time-range-picker__captions')
    expect(captions.find('button, [role=button], [tabindex]').exists()).toBe(false)
    await captions.findAll('dt')[1].trigger('click')
    expect(captions.get('[aria-current=true] dt').text()).toBe('开始时间')
    expect(wrapper.getComponent(Picker).props('columns')).toHaveLength(6)
    expect(wrapper.find('.mp-time-picker__clock').exists()).toBe(false)
    expect(TimeRangePicker.props.timePickerProps).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  } finally {
    wrapper.unmount()
  }
})
