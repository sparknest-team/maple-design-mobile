import { h } from 'vue'
import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Carousel, { CarouselItem } from '..'

test('public slide indices start at zero across model, commands, change and indicator scope', async () => {
  let scope
  const wrapper = mount(Carousel, {
    slots: {
      default: () => [1, 2, 3].map((number) => h(CarouselItem, { key: number }, () => String(number))),
      indicator: (value) => {
        scope = value
        return h('span', String(value.index))
      },
    },
  })
  try {
    expect(scope.index).toBe(0)
    expect(scope.slideNumber).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.vm.to(2)
    await wrapper.vm.$nextTick()
    expect(scope.index).toBe(2)
    expect(wrapper.emitted('change')).toEqual([[2, 0, true]])
    wrapper.vm.next()
    await wrapper.vm.$nextTick()
    expect(scope.index).toBe(0)
    expect(wrapper.emitted('change').at(-1)).toEqual([0, 2, true])
  } finally {
    wrapper.unmount()
  }
})

test('fractional public slide indices are truncated before wrapping or clamping', async () => {
  let scope
  const wrapper = mount(Carousel, {
    props: { loop: true, moveSpeed: 0 },
    slots: {
      default: () => [1, 2, 3].map((number) => h(CarouselItem, { key: number }, () => String(number))),
      indicator: (value) => {
        scope = value
        return h('span', String(value.index))
      },
    },
  })
  try {
    wrapper.vm.to(1.9)
    await wrapper.vm.$nextTick()
    expect(scope.index).toBe(1)
    wrapper.vm.to(-1.5)
    await wrapper.vm.$nextTick()
    expect(scope.index).toBe(2)
    await wrapper.setProps({ loop: false, modelValue: 1.9 })
    expect(scope.index).toBe(1)
    await wrapper.setProps({ modelValue: -1.5 })
    expect(scope.index).toBe(0)
  } finally {
    wrapper.unmount()
  }
})
