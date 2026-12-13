import type { PropType } from 'vue'

export const CHECKBOX_VARIANTS = ['default', 'capsule', 'enclosed', 'outline'] as const
export type CheckboxVariant = (typeof CHECKBOX_VARIANTS)[number]
export const checkboxVariantProp = {
  type: String as PropType<CheckboxVariant>,
  default: 'default' as CheckboxVariant,
  validator: (value: unknown): value is CheckboxVariant => CHECKBOX_VARIANTS.includes(value as CheckboxVariant),
}
