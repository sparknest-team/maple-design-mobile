import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, test } from 'vitest'
import Textarea from '..'

const owners: ReturnType<typeof mount>[] = []
afterEach(() => {
  owners.splice(0).forEach((owner) => owner.unmount())
})
test('supported local editor reports one open-change notification per transition', async () => {
  const owner = mount(Textarea, { attachTo: document.body, props: { editMode: 'popup', defaultValue: 'draft' } })
  owners.push(owner)
  await owner.get('[role="button"].mp-field-presentation__reference').trigger('click')
  await flushPromises()
  expect(owner.emitted('open-change')).toEqual([[true]])
  const cancel = document.body.querySelector('[role="dialog"] footer button:last-child') as HTMLButtonElement
  expect(cancel).toBeTruthy()
  cancel.click()
  await flushPromises()
  expect(owner.emitted('open-change')).toEqual([[true], [false]])
})
test('popup reference uses div[role="button"], preserves mp-textarea host root, and avoids textarea min-height override', () => {
  const owner = mount(Textarea, { props: { editMode: 'popup', size: 'sm' } })
  owners.push(owner)
  expect(owner.element.tagName).toBe('DIV')
  expect(owner.classes()).toContain('mp-textarea')
  expect(owner.classes()).toContain('mp-textarea--popup')
  expect(owner.classes()).toContain('mp-field-presentation-host')
  const trigger = owner.get('div.mp-field-presentation__reference[role="button"]')
  expect(trigger.classes()).toContain('mp-field-presentation__reference--size-sm')
  expect(trigger.classes()).not.toContain('mp-textarea__reference')

  const readOwner = mount(Textarea, { props: { readPretty: true, size: 'sm', defaultValue: 'saved' } })
  owners.push(readOwner)
  expect(readOwner.get('.mp-field-presentation__read').classes()).toContain('mp-field-presentation__read--size-sm')
})
test('direct native selection and element reference remain exposed', async () => {
  const owner = mount(Textarea, { attachTo: document.body, props: { editMode: 'direct', defaultValue: 'direct' } })
  owners.push(owner)
  await flushPromises()
  owner.vm.focus()
  owner.vm.select()
  const input = owner.get('textarea').element
  expect(owner.vm.textareaRef).toBe(input)
  expect([input.selectionStart, input.selectionEnd]).toEqual([0, 6])
  owner.vm.blur()
})
