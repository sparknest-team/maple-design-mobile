import { computed, inject, provide, type ComputedRef, type InjectionKey, type Ref } from 'vue'
import { type ComponentSize, type SemanticStatus } from '../utils/constants'
import { resolveFormControlState } from '../utils/form-control-context'
import { type FormItemValidateTrigger } from './item-props'
import { useForm } from './provide'

export interface FormItemEventHandlers {
  onChange?: (event?: Event) => void
  onInput?: (event?: Event) => void
  onFocus?: (event?: Event) => void
  onBlur?: (event?: Event) => void
  onClear?: (event?: Event) => void
}

export interface FormItemProvider {
  error: ComputedRef<boolean>
  errorMessage: ComputedRef<string>
  disabled: ComputedRef<boolean>
  readonly: ComputedRef<boolean>
  size: ComputedRef<ComponentSize | undefined>
  status?: ComputedRef<SemanticStatus | undefined>
  hasOuterLabel: ComputedRef<boolean>
  feedback?: ComputedRef<string | undefined>
  eventHandlers: ComputedRef<FormItemEventHandlers>
  validateWithTrigger: (trigger: FormItemValidateTrigger) => void
}

export const FORM_ITEM_BIND_CONTROL_KEY: InjectionKey<FormItemProvider | null> = Symbol('FORM_ITEM_BIND_CONTROL_KEY')

export function useFormItem(
  options: {
    disabled?: Ref<boolean | undefined> | ComputedRef<boolean | undefined>
    readonly?: Ref<boolean | undefined> | ComputedRef<boolean | undefined>
    size?: Ref<ComponentSize | undefined> | ComputedRef<ComponentSize | undefined>
    status?: Ref<SemanticStatus | undefined> | ComputedRef<SemanticStatus | undefined>
    error?: Ref<boolean | undefined> | ComputedRef<boolean | undefined>
    formDisabled?: Ref<boolean | undefined> | ComputedRef<boolean | undefined>
    formReadonly?: Ref<boolean | undefined> | ComputedRef<boolean | undefined>
    formSize?: Ref<ComponentSize | undefined> | ComputedRef<ComponentSize | undefined>
    uninject?: boolean
  } = {},
) {
  const context = useForm()
  const injectedItem = inject(FORM_ITEM_BIND_CONTROL_KEY, null)
  const form = options.uninject ? undefined : context.form
  const formItem = options.uninject ? null : injectedItem

  const mergedDisabled = computed(() =>
    resolveFormControlState(
      options.disabled?.value,
      formItem?.disabled.value,
      options.formDisabled?.value ?? form?.disabled.value,
      false,
    ),
  )
  const mergedReadonly = computed(() =>
    resolveFormControlState(
      options.readonly?.value,
      formItem?.readonly.value,
      options.formReadonly?.value ?? form?.readonly.value,
      false,
    ),
  )
  const mergedSize = computed(() =>
    resolveFormControlState(
      options.size?.value,
      formItem?.size.value,
      options.formSize?.value ?? form?.size.value,
      'md',
    ),
  )
  const mergedStatus = computed(() =>
    resolveFormControlState(options.status?.value, formItem?.status?.value, undefined, undefined),
  )
  const mergedError = computed(() =>
    resolveFormControlState(options.error?.value, formItem?.error.value, undefined, false),
  )
  const errorMessage = computed(() => formItem?.errorMessage.value || '')
  const eventHandlers = computed(() => formItem?.eventHandlers.value || {})
  const hasOuterLabel = computed(() => formItem?.hasOuterLabel.value || false)
  const feedback = computed(() => formItem?.feedback?.value)

  return {
    formItem,
    mergedDisabled,
    mergedReadonly,
    mergedSize,
    mergedStatus,
    mergedError,
    errorMessage,
    eventHandlers,
    hasOuterLabel,
    feedback,
  }
}

export function bindFormItem(provider: FormItemProvider) {
  provide(FORM_ITEM_BIND_CONTROL_KEY, provider)
}
