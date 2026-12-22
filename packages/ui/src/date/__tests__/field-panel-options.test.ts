import { describe, expect, it } from 'vitest'
import { dateFieldPanelOptions } from '../field-panel-options'
import type { DateFieldProps } from '../field-state'

describe('date field nested interactiveMode ownership', () => {
  it('never takes the interactiveMode selector from nested field options', () => {
    for (const range of [false, true]) {
      const nested = { interactiveMode: 'picker', presentation: 'picker', dayStartOfWeek: 1 }
      const options = (range ? { dayStartOfWeek: 1 } : { datePickerProps: nested }) as unknown as DateFieldProps
      const result = dateFieldPanelOptions(options, range)
      expect(result.interactiveMode).toBeUndefined()
      expect(result.presentation).toBeUndefined()
      expect(result.dayStartOfWeek).toBe(1)
      expect(
        dateFieldPanelOptions({ ...options, interactiveMode: 'picker' } as unknown as DateFieldProps, range)
          .interactiveMode,
      ).toBe('picker')
    }
  })
  it('passes range appearance and model from the field', () => {
    const result = dateFieldPanelOptions(
      {
        datePickerProps: { hint: '设备', color: 'red' },
        pickerProps: {},
        timePickerProps: {},
        modelValue: ['2025-01-01', '2025-01-02'],
      } as unknown as DateFieldProps,
      true,
    )
    expect(result.datePickerProps).toEqual({ hint: '设备', color: 'red' })
    expect(result.modelValue).toEqual(['2025-01-01', '2025-01-02'])
  })
  it('filters owner keys from inner calendar appearance', () => {
    const result = dateFieldPanelOptions(
      {
        datePickerProps: { color: 'blue', modelValue: '2020-01-01', 'onUpdate:modelValue': () => undefined },
      } as unknown as DateFieldProps,
      true,
    )
    expect(result.datePickerProps).toEqual({ color: 'blue' })
  })
})
