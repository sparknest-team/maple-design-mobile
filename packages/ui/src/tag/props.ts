import type { PropType } from 'vue'
import type { CompatiblePublicProps } from '../_utils/public-props'
import { controlShapes, type ComponentSize, type ControlShape, type SemanticStatus } from '../utils/constants'
import { surfaceVariants } from '../utils/surface-variants'
import type { TagColor, TagVariant } from './types'

export const tagVariants = surfaceVariants
export const tagShapes = controlShapes
export type TagShape = ControlShape

export const tagProps = {
  color: String as PropType<TagColor | string>,
  size: { type: String as PropType<ComponentSize>, default: 'md' },
  status: { type: String as PropType<SemanticStatus>, default: 'default' },
  variant: {
    type: String as PropType<TagVariant>,
    default: 'tonal',
    validator: (value: unknown): value is TagVariant => tagVariants.includes(value as TagVariant),
  },
  shape: {
    type: String as PropType<TagShape>,
    default: 'default',
    validator: (value: unknown): value is TagShape => tagShapes.includes(value as TagShape),
  },
  show: { type: Boolean, default: undefined },
  defaultShow: { type: Boolean, default: true },
  loading: { type: Boolean, default: false },
  closable: { type: Boolean, default: false },
  closeButtonAriaLabel: String,
  checkable: { type: Boolean, default: false },
  modelValue: { type: Boolean, default: undefined },
  defaultValue: { type: Boolean, default: true },
  nowrap: { type: Boolean, default: false },
  textColor: String,
}

export type TagProps = CompatiblePublicProps<typeof tagProps>

export { TAG_COLORS } from './types'
export type { TagColor, TagVariant } from './types'
