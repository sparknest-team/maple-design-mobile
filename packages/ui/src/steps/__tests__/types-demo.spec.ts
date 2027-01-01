import { flushPromises, mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Steps, { Step } from '..'
import { useDemoControls } from '../../../test-utils/demo-controls'
import { RadioGroup } from '../../radio'
import Demo from '../example/demos/types.vue'

useDemoControls()

test('four Steps appearances share selectable progress', async () => {
  const wrapper = mount(Demo, { global: { components: { MpSteps: Steps, MpStep: Step, MpRadioGroup: RadioGroup } } })
  try {
    expect(wrapper.findAllComponents(Steps).map((control) => control.props('type'))).toEqual([
      'default',
      'arrow',
      'dot',
      'navigation',
    ])
    wrapper.getComponent(RadioGroup).vm.$emit('update:modelValue', 2)
    await flushPromises()
    expect(wrapper.findAllComponents(Steps).map((control) => control.props('modelValue'))).toEqual([2, 2, 2, 2])
    await wrapper.get('[data-step-type="dot"] [data-step-index]').trigger('click')
    await flushPromises()
    expect(wrapper.findAllComponents(Steps).map((control) => control.props('modelValue'))).toEqual([0, 0, 0, 0])
  } finally {
    wrapper.unmount()
  }
})
