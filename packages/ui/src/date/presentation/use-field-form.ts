import { computed, inject } from 'vue'
import { useFormItem } from '../../form/item-provide'
import { useForm } from '../../form/provide'
import { inputGroupKey } from '../../input/context'
import type { DateFieldProps } from '../field-state'

export function useDateFieldForm(options: () => DateFieldProps) {
  const group = inject(inputGroupKey, undefined)
  const { form } = useForm()
  const item = useFormItem({
    status: computed(() => options().status ?? group?.status.value),
    error: computed(() => options().error),
  })
  return {
    disabled: computed(() =>
      Boolean(
        form?.disabled.value || group?.disabled.value || (!Array.isArray(options().disabled) && options().disabled),
      ),
    ),
    readonly: computed(() => Boolean(form?.readonly.value || group?.readonly.value || options().readonly)),
    error: item.mergedError,
    size: computed(() => options().size ?? group?.size.value),
    status: item.mergedStatus,
    variant: computed(() => options().variant ?? group?.variant.value ?? 'outline'),
    hint: computed(() => !item.hasOuterLabel.value && Boolean(options().hint ?? group?.hint.value)),
    feedback: item.feedback,
    events: item.eventHandlers,
  }
}
