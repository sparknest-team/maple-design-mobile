import type { InjectionKey, Slots } from 'vue'
import type { ComponentSize, SemanticStatus } from '../utils/constants'
import type { RegisterChoice } from './use-checkbox-group-methods'
import type { CheckboxVariant } from './variant'

export interface CheckboxGroupContext {
  registerChoice: RegisterChoice
  computedValue: (string | number | boolean)[]
  size: ComponentSize
  variant: CheckboxVariant
  status?: SemanticStatus
  disabled: boolean
  readonly: boolean
  error: boolean
  formErrorId?: string
  isMaxed: boolean
  name?: string
  slots: Slots
  handleChange(value: (string | number | boolean)[], event?: Event): void
}
export const checkboxGroupKey: InjectionKey<CheckboxGroupContext> = Symbol('CheckboxGroup')
