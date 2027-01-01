import { defineComponent, h, nextTick, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, test } from 'vitest'
import Input from '../../../input'
import Switch from '../../../switch'
import FieldPresentation from '../FieldPresentation.vue'

const owners: ReturnType<typeof mount>[] = []
afterEach(() => owners.splice(0).forEach((owner) => owner.unmount()))

describe('withFieldPresentation strict modelValue !== undefined controlled check', () => {
  test('treats explicit modelValue=undefined as uncontrolled in direct and popup modes', async () => {
    const direct = mount(Input, {
      props: {
        editMode: 'direct',
        modelValue: undefined,
        defaultValue: 'init',
      },
    })
    owners.push(direct)
    const input = direct.find('input')
    expect(input.element.value).toBe('init')
    await input.setValue('updated')
    await flushPromises()
    expect(input.element.value).toBe('updated')

    const deferred = mount(Input, {
      props: {
        editMode: 'popup',
        modelValue: undefined,
        defaultValue: 'before',
        popupContainer: false,
      },
    })
    owners.push(deferred)
    expect(deferred.find('.mp-field-presentation__reference').text()).toBe('before')
    const fp = deferred.getComponent(FieldPresentation)
    fp.vm.$emit('open', true)
    await flushPromises()
    const popupInput = deferred.find('input')
    await popupInput.setValue('after')
    fp.vm.$emit('confirm')
    await flushPromises()
    expect(deferred.find('.mp-field-presentation__reference').text()).toBe('after')
  })

  test('keeps modelValue=null strictly controlled with emptyValue=null', async () => {
    const owner = mount(Switch, {
      props: {
        editMode: 'popup',
        modelValue: null,
        clearable: true,
        emptyValue: null,
        popupContainer: false,
      },
    })
    owners.push(owner)
    const fp = owner.getComponent(FieldPresentation)
    expect(fp.props('empty')).toBe(true)
    fp.vm.$emit('open', true)
    await flushPromises()
    fp.vm.$emit('clear')
    fp.vm.$emit('confirm')
    await flushPromises()
    expect(fp.props('empty')).toBe(true)
  })

  test('clears localValue when external modelValue transitions from defined to undefined', async () => {
    const val = ref<string | undefined>('hello')
    const owner = mount(
      defineComponent({
        setup() {
          return () =>
            h(Input, {
              editMode: 'popup',
              modelValue: val.value,
              'onUpdate:modelValue': (next: string | undefined) => {
                val.value = next
              },
              popupContainer: false,
            })
        },
      }),
    )
    owners.push(owner)
    expect(owner.find('.mp-field-presentation__reference').text()).toBe('hello')
    val.value = undefined
    await nextTick()
    const fp = owner.getComponent(FieldPresentation)
    expect(fp.props('empty')).toBe(true)
    expect(owner.find('.mp-field-presentation__reference').text()).not.toContain('hello')
  })
})
