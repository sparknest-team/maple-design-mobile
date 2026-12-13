import type { PropType } from 'vue'
import { componentSizes, semanticStatuses } from '../utils/constants'
import type { ComponentSize, Orientation, SemanticStatus } from '../utils/constants'
import { positiveLength } from '../utils/size-length'

export const choiceOrientationProp = {
  type: String as PropType<Orientation>,
  default: 'horizontal',
  validator: (value: string) => ['horizontal', 'vertical'].includes(value),
}
export const choiceIconSizeProp = {
  type: [String, Number] as PropType<string | number>,
  validator: (value: unknown) => positiveLength(value, '') !== '',
}
export const choiceSizeProp = {
  type: String as PropType<ComponentSize>,
  validator: (value: unknown) => componentSizes.includes(value as ComponentSize),
}
export const choiceStatusProp = {
  type: String as PropType<SemanticStatus>,
  validator: (value: unknown) => semanticStatuses.includes(value as SemanticStatus),
}
