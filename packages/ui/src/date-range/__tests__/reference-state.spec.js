import { h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import DateRange from '..'
import DateInput from '../../date'
import Form from '../../form'

const initial = ['2026-11-03', '2026-11-05']
describe('DateRange native reference contract', () => {
  test('popup uses a borderless range reference with a chevron and keeps clearing inside the editor', async () => {
    const w = mount(DateRange, { props: { editMode: 'popup', modelValue: initial, clearable: true } })
    try {
      expect(w.find('.mp-picker-field--text-reference').exists()).toBe(true)
      expect(w.find('.mp-field-decorator__clear-btn').exists()).toBe(false)
      expect(w.findComponent({ name: 'MIconRight' }).exists()).toBe(true)
      expect(w.findAll('input')).toHaveLength(0)
      expect(w.findAll('.mp-picker-field__reference-text').map((item) => item.text())).toEqual(initial)
      await w.find('.mp-picker-field__reference-text').trigger('click')
      expect(w.emitted('update:open')).toEqual([[true]])
      await w.setProps({ editMode: 'direct' })
      expect(w.find('.mp-picker-field--text-reference').exists()).toBe(false)
      expect(w.find('.mp-field-decorator__border').exists()).toBe(true)
    } finally {
      w.unmount()
    }
  })
  test('empty popup shows one range prompt, arrays retain their endpoint positions', async () => {
    const warnings = []
    const w = mount(DateRange, {
      global: { config: { warnHandler: (message) => warnings.push(message) } },
      props: {
        editMode: 'popup',
        valueFormat: 'YYYY-MM-DD',
        hint: false,
        placeholder: 'Explicit range placeholder',
      },
    })
    try {
      const placeholdersText = () => w.findAll('.mp-picker-field__reference-text').map((item) => item.text())
      expect(placeholdersText()).toEqual(['Explicit range placeholder'])
      expect(w.find('.mp-picker-field__separator').exists()).toBe(false)
      await w.setProps({ placeholder: undefined })
      expect(placeholdersText()).toEqual(['请选择日期范围'])
      await w.setProps({ disabled: [true, false] })
      expect(placeholdersText()).toEqual(['请选择日期范围'])
      expect(w.get('.mp-picker-field__reference-text').attributes('tabindex')).toBe('0')
      await w.setProps({ disabled: false, placeholder: '' })
      expect(placeholdersText()).toEqual([''])
      const placeholders = Object.freeze(['From', 'Until'])
      await w.setProps({ placeholder: placeholders })
      expect(placeholdersText()).toEqual(['From', 'Until'])
      expect(placeholders).toEqual(['From', 'Until'])
      expect(warnings).toEqual([])
      expect(w.emitted('update:modelValue')).toBeUndefined()
    } finally {
      w.unmount()
    }
  })
  test('readonly range references remain focusable without allowing activation', async () => {
    const w = mount(DateRange, {
      attachTo: document.body,
      props: {
        editMode: 'popup',
        modelValue: initial,
        valueFormat: 'YYYY-MM-DD',
        readonly: true,
        clearable: true,
        hint: false,
      },
    })
    try {
      const inputs = w.findAll('.mp-picker-field__reference-text')
      expect(inputs).toHaveLength(2)
      for (const input of inputs) {
        expect(input.attributes('aria-disabled')).toBe('true')
        input.element.focus()
        expect(document.activeElement).toBe(input.element)
        await input.trigger('click')
        await input.trigger('keydown', { key: 'Enter' })
      }
      expect(w.emitted('update:open')).toBeUndefined()
      expect(w.emitted('update:modelValue')).toBeUndefined()
      expect(w.find('[class*="field-decorator__clear-btn"]').exists()).toBe(false)
      await w.setProps({ disabled: [true, false] })
      expect(inputs[0].attributes('tabindex')).toBeUndefined()
      expect(inputs[1].attributes('tabindex')).toBe('0')
      inputs[1].element.focus()
      expect(document.activeElement).toBe(inputs[1].element)
      await w.setProps({ disabled: true })
      expect(inputs.every((input) => input.attributes('tabindex') === undefined)).toBe(true)
    } finally {
      w.unmount()
    }
  })
  test('popup trigger ignores filled variant, empty single Date popup uses placeholder styling, and omitted size inherits Form size', () => {
    const popupFilled = mount(DateRange, {
      props: { editMode: 'popup', variant: 'filled', modelValue: initial },
    })
    const emptyDate = mount(DateInput, {
      props: { editMode: 'popup' },
    })
    const formInherited = mount(() =>
      h(Form, { size: 'lg' }, () => [h(DateInput, { editMode: 'direct' }), h(DateRange, { editMode: 'direct' })]),
    )
    try {
      expect(popupFilled.find('.mp-picker-field--text-reference').exists()).toBe(true)
      expect(popupFilled.find('.mp-field-decorator--variant-filled').exists()).toBe(false)

      const placeholder = emptyDate.find('.mp-field-presentation__reference-placeholder')
      expect(placeholder.exists()).toBe(true)
      expect(placeholder.text()).toBe('选择日期')

      expect(formInherited.findAll('.mp-field-decorator--size-lg')).toHaveLength(2)
    } finally {
      popupFilled.unmount()
      emptyDate.unmount()
      formInherited.unmount()
    }
  })
})
