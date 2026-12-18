import type { PropType } from 'vue'
import type { SemanticStatus } from '../utils/constants'

export type FormItemAsteriskPosition = 'start' | 'end'
export type FormItemValidateStatus = 'success' | 'warning' | 'danger' | 'validating'

/** Presentation only: explicit status never changes the validator's result. */
export function resolveFormItemStatus(
  explicit: FormItemValidateStatus | undefined,
  automatic: FormItemValidateStatus | '' | undefined,
) {
  return explicit ?? automatic
}

export function mapValidateStatusToSemanticStatus(
  validateStatus: FormItemValidateStatus | '' | undefined,
  options?: { explicit?: boolean },
): SemanticStatus | undefined {
  if (validateStatus === 'danger') {
    return 'danger'
  }
  if (validateStatus === 'warning') {
    return 'warning'
  }
  if (validateStatus === 'success') {
    return options?.explicit === false ? undefined : 'success'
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
