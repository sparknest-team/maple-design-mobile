import { type PropType } from 'vue'
import { semanticStatuses, type SemanticStatus } from '../utils/constants'

export type SignatureDataUrlType = 'png' | 'jpg'

export const props = {
  lineWidth: {
    type: [Number, String],
    default: 2,
  },
  strokeStyle: {
    type: String,
    default: 'currentColor',
  },
  dataUrlType: {
    type: String as PropType<SignatureDataUrlType>,
    default: 'png',
  },
  status: {
    type: String as PropType<SemanticStatus>,
    validator: (value: SemanticStatus) => semanticStatuses.includes(value),
  },
}
