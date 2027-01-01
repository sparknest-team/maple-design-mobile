import { h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Group from '../ImagePreviewGroup.vue'

test('image indices are zero-based for defaults, commands, events and custom indicators', async () => {
  let scope
  const wrapper = mount(Group, {
    props: { images: ['/one.png', '/two.png'], open: true, popupContainer: false, loop: true },
    slots: {
      indicator: (value) => {
        scope = value
        return h('span', String(value.index))
      },
    },
  })
  try {
    expect(scope.index).toBe(0)
    expect(scope.imageNumber).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.vm.to(1)
    await nextTick()
    expect(scope.index).toBe(1)
    expect(wrapper.emitted('change')).toEqual([[1, 0]])
    wrapper.vm.next()
    await nextTick()
    expect(scope.index).toBe(0)
    expect(wrapper.emitted('change').at(-1)).toEqual([0, 1])
    wrapper.vm.open(1)
    await nextTick()
    expect(scope.index).toBe(1)
    const count = wrapper.emitted('change').length
    wrapper.vm.to(-1)
    wrapper.vm.open(-1)
    wrapper.vm.to(2)
    wrapper.vm.open(2)
    await nextTick()
    expect(scope.index).toBe(1)
    expect(wrapper.emitted('change')).toHaveLength(count)
  } finally {
    wrapper.unmount()
  }
})

test('external controlled assignment updates the previous image index without notifying', async () => {
  const wrapper = mount(Group, {
    props: { images: ['/one.png', '/two.png', '/three.png'], modelValue: 0, popupContainer: false },
  })
  try {
    await wrapper.setProps({ modelValue: 1 })
    expect(wrapper.emitted('change')).toBeUndefined()
    wrapper.vm.to(2)
    expect(wrapper.emitted('change')).toEqual([[2, 1]])
  } finally {
    wrapper.unmount()
  }
})

test('controlled open proposes the requested image index only once', () => {
  const wrapper = mount(Group, { props: { images: ['/one.png', '/two.png'], modelValue: 0, popupContainer: false } })
  try {
    wrapper.vm.open(1)
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])
    expect(wrapper.emitted('change')).toEqual([[1, 0]])
  } finally {
    wrapper.unmount()
  }
})
