import type { VueWrapper } from '@vue/test-utils'

// Endpoint mode panels expose top endpoint tabs; direct/part fields fall back to external controls.
export function rangeControls(wrapper: VueWrapper<any>) {
  return wrapper.find('.mp-date-panel__endpoint-tab').exists()
    ? wrapper.findAll('.mp-date-panel__endpoint-tab')
    : wrapper.findAll('input[role="combobox"], .mp-picker-field__reference-text')
}
