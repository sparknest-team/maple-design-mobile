import { withInstall } from '../utils/components'
import { TAG_COLORS, tagProps, tagShapes, tagVariants } from './props'
import _TagSource from './Tag.vue'

const _Tag = withInstall(_TagSource)

export type TagInstance = InstanceType<typeof _Tag>
export type { TagColor, TagProps, TagShape, TagVariant } from './props'
export { TAG_COLORS, tagProps, tagShapes, tagVariants }

export const _TagComponent: typeof _Tag = _Tag

export default _Tag

export type { TagSlots, TagEmits } from './types'
