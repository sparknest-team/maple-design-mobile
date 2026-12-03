import { h } from 'vue'
import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import DateRange from '../../date-range'
import FormItem from '../FormItem.vue'

it.each(['period label', '\u00a0'])('keeps the generated label association independent of item ID %j', async (id) => {
  const wrapper = mount(FormItem, {
    props: { label: 'Period', id },
    slots: { default: () => h(DateRange, { editMode: 'direct' }) },
  })
  try {
    const labelId = wrapper.get('label').attributes('id')
    expect(labelId).toBeTruthy()
    expect(labelId).not.toBe(id)
    await wrapper.setProps({ id: 'new-id' })
    expect(wrapper.get('[role="group"]').attributes('aria-labelledby')).toBe(labelId)
  } finally {
    wrapper.unmount()
  }
})
