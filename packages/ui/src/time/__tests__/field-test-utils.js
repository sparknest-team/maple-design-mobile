import { mount } from '@vue/test-utils'
import TimeFieldContent from '../presentation/TimeFieldContent.vue'

// Keep the field and its time panel connected so wheel changes reach the field.
export function mountField(Component, options = {}) {
  return mount(Component, {
    ...options,
    global: {
      ...options.global,
      stubs: {
        MpTrigger: { template: '<div><slot /><slot name="content" /></div>' },
        MpPicker: true,
        ...options.global?.stubs,
      },
    },
  })
}
export function fieldView(wrapper) {
  return wrapper.findComponent(TimeFieldContent)
}
export function fieldState(wrapper) {
  return fieldView(wrapper).props('state')
}
export function changeWheel(wrapper, values) {
  wrapper.findComponent({ name: 'MpPicker' }).vm.$emit('change', values)
}
export function selectField(wrapper, value) {
  fieldState(wrapper).select(value, wrapper.props('disableConfirm'))
}
