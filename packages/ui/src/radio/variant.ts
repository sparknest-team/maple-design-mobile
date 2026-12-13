import type { PropType } from 'vue'

export const RADIO_VARIANTS = ['default', 'capsule', 'enclosed', 'outline'] as const
export type RadioVariant = (typeof RADIO_VARIANTS)[number]
export const radioVariantProp = {
  type: String as PropType<RadioVariant>,
  default: 'default' as RadioVariant,
  validator: (value: unknown): value is RadioVariant => RADIO_VARIANTS.includes(value as RadioVariant),
}
