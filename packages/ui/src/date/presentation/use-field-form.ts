import { computed, inject } from 'vue'
import { useFormItem } from '../../form/item-provide'
import { inputGroupKey } from '../../input/context'
import type { DateFieldProps } from '../field-state'

export function useDateFieldForm(options: () => DateFieldProps) {
  const group = inject(inputGroupKey, undefined)
  const item = useFormItem({
    size: computed(() => options().size ?? group?.size.value),
    status: computed(() => options().status ?? group?.status.value),
    disabled: computed(() => {
      const value = options().disabled
      return (Array.isArray(value) ? undefined : value) ?? group?.disabled.value
    }),
    readonly: computed(() => options().readonly ?? group?.readonly.value),
  })
  return {
    disabled: item.mergedDisabled,
    readonly: item.mergedReadonly,
    size: item.mergedSize,
    status: item.mergedStatus,
    variant: computed(() => options().variant ?? group?.variant.value ?? 'outline'),
    hint: computed(() => !item.hasOuterLabel.value && Boolean(options().hint ?? group?.hint.value)),
    feedback: item.feedback,
    events: item.eventHandlers,
  }
}
