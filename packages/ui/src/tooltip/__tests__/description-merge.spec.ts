import { h, nextTick, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Tooltip from '../Tooltip.vue'

test('combines original and custom descriptions with tooltip and restores them', async () => {
  const custom = ref('custom shared')
  const wrapper = mount(Tooltip, {
    attachTo: document.body,
    props: {
      trigger: 'manual',
      content: 'Tip',
      popupContainer: false,
    },
    slots: {
      reference: ({ bindReference }) =>
        h('button', bindReference({ 'aria-describedby': 'original shared ' + custom.value }), 'Open'),
    },
  })
  const reference = wrapper.get('button').element
  try {
    await nextTick()
    expect(reference.getAttribute('aria-describedby')).toBe('original shared custom shared')
    wrapper.vm.open()
    await nextTick()
    const id = wrapper.get('[role=tooltip]').attributes('id')
    expect(reference.getAttribute('aria-describedby')?.split(/\s+/)).toEqual(['original', 'shared', 'custom', id])
    custom.value = 'new'
    await nextTick()
    expect(reference.getAttribute('aria-describedby')?.split(/\s+/)).toEqual(['original', 'shared', 'new', id])
    wrapper.vm.close()
    await nextTick()
    expect(reference.getAttribute('aria-describedby')).toBe('original shared new')
  } finally {
    wrapper.unmount()
  }
})
