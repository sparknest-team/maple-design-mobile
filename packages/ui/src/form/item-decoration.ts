import type { PropType } from 'vue'
import type { SemanticStatus } from '../utils/constants'

export type FormItemAsteriskPosition = 'start' | 'end'
export type FormItemValidateStatus = 'success' | 'warning' | 'error' | 'validating'

/** Presentation only: explicit status never changes the validator's result. */
export function resolveFormItemStatus(
  explicit: FormItemValidateStatus | undefined,
  automatic: FormItemValidateStatus | '' | undefined,
) {
  return explicit ?? automatic
}

export function mapValidateStatusToSemanticStatus(
  validateStatus: FormItemValidateStatus | '' | undefined,
): SemanticStatus | undefined {
  if (validateStatus === 'error') {
    return 'danger'
  }
  if (validateStatus === 'warning') {
    return 'warning'
  }
  if (validateStatus === 'success') {
    return 'success'
  }
  return undefined
}

export const formItemDecorationProps = {
  tooltip: String,
  showColon: { type: Boolean, default: false },
  contentClass: [String, Array, Object],
  contentFlex: { type: Boolean, default: true },
  for: String,
  labelComponent: { type: String, default: 'label' },
  asteriskPosition: { type: String as PropType<FormItemAsteriskPosition>, default: 'start' },
}
