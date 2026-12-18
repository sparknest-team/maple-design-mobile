import { toRef } from 'vue'
import { useFormItem } from '../form/item-provide'
import { useForm } from '../form/provide'
import type { ComponentSize, SemanticStatus } from '../utils/constants'

export function useChoiceForm(props: {
  disabled?: boolean
  readonly?: boolean
  size?: ComponentSize
  status?: SemanticStatus
}) {
  const { form } = useForm()
  return useFormItem({
    size: toRef(props, 'size'),
    formSize: form?.size,
    status: toRef(props, 'status'),
    disabled: toRef(props, 'disabled'),
    readonly: toRef(props, 'readonly'),
    formDisabled: form?.disabled,
    formReadonly: form?.readonly,
  })
}
