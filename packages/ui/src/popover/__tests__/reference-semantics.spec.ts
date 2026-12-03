import { h, nextTick, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Popover from '../Popover.vue'

test('reference describes the expandable group without claiming it is a menu', async () => {
  const wrapper = mount(Popover, {
    attachTo: document.body,
    props: { title: 'Details', content: 'More information', popupContainer: false },
    slots: { default: () => h('button', 'Open') },
  })
  try {
    await nextTick()
    const reference = wrapper.get('button')
    expect(reference.attributes('aria-haspopup')).toBeUndefined()
    expect(reference.attributes('aria-expanded')).toBe('false')
    await reference.trigger('click')
    await nextTick()
    const panel = wrapper.get('[role=group]')
    expect(reference.attributes('aria-controls')).toBe(panel.attributes('id'))
    expect(reference.attributes('aria-expanded')).toBe('true')
    expect(panel.get(`#${panel.attributes('aria-labelledby')}`).text()).toBe('Details')
    expect(reference.attributes('aria-haspopup')).toBeUndefined()
  } finally {
    wrapper.unmount()
  }
})

test('explicit reference attributes survive updates and original attributes are restored', async () => {
  const popupRole = ref('dialog')
  const wrapper = mount(Popover, {
    attachTo: document.body,
    props: { content: 'Info', popupContainer: false },
    slots: {
      reference: ({ bindReference }) => h('button', bindReference({ 'aria-haspopup': popupRole.value }), 'Open'),
    },
  })
  const reference = wrapper.get('button').element
  try {
    await nextTick()
    expect(reference.getAttribute('aria-haspopup')).toBe('dialog')
    popupRole.value = 'tree'
    await nextTick()
    expect(reference.getAttribute('aria-haspopup')).toBe('tree')
    popupRole.value = 'listbox'
    await nextTick()
    expect(reference.getAttribute('aria-haspopup')).toBe('listbox')
  } finally {
    wrapper.unmount()
  }
  expect(reference.getAttribute('aria-haspopup')).toBe('listbox')
})
