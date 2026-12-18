<template>
  <mp-row
    :ref="setFormItemRef"
    :div="mergedLayout !== 'horizontal' || !showLabel || noStyle"
    :wrap="layoutWrap"
    :class="[
      rowClass,
      itemDivider && !noStyle && n('--divided'),
      classes(n(), n('$--box'), n(`--${mergedLayout}`), [noStyle, n('--no-style')], [showLabel, n('--with-label')]),
    ]"
    :gutter="0"
    v-bind="rowProps"
    :data-presentation="presentationState.resolved.value === 'direct' ? undefined : presentationState.resolved.value"
  >
    <mp-col
      v-if="showLabel"
      v-bind="labelCol"
      :style="[labelStyle, labelHeightStyle]"
      :class="classes(n('label-col'), [fixedLabel, n('label-col--flex')], [measureLabel, n('label-col--auto')])"
    >
      <FormItemLabel
        :measure-width="measureLabel"
        :registry="labelRegistry"
        :required="!presentationState.readPretty.value && showAsterisk"
        :show-colon="showColon"
        :asterisk-position="asteriskPosition"
        :component="labelComponent"
        :id="labelContextId"
        :for="labelTarget"
        :tooltip="tooltip"
      >
        <slot name="label">{{ label }}</slot>
      </FormItemLabel>
    </mp-col>

    <mp-col :class="n('wrapper')" v-bind="wrapperCol" :style="wrapperStyle">
      <div
        ref="contentRef"
        :role="nativeGroup ? 'group' : undefined"
        :aria-labelledby="nativeGroup ? labelContextId : undefined"
        :style="contentStyle"
        :class="[n('content'), { [n('content--flex')]: contentFlex }, contentClass]"
      >
        <slot />
      </div>

      <mp-form-details
        v-if="!noStyle"
        data-form-item-feedback
        :error-message="presentationState.readPretty.value ? '' : visibleErrorMessage"
        :extra-message="extra"
      >
        <template v-if="$slots.extra" #extra-message>
          <slot name="extra" />
        </template>
      </mp-form-details>

      <div
        v-if="!noStyle && !visibleErrorMessage && (help || $slots.help)"
        :id="helpDescriptionVisible ? helpId : undefined"
        :class="n('help')"
      >
        <slot name="help">{{ help }}</slot>
      </div>
    </mp-col>
  </mp-row>
</template>

<script lang="ts">
import type { ComponentPublicInstance, SlotsType } from 'vue'
import {
  computed,
  defineComponent,
  inject,
  nextTick,
  onActivated,
  onBeforeUnmount,
  onBeforeUpdate,
  onDeactivated,
  onMounted,
  provide,
  reactive,
  ref,
  useSlots,
  watch,
} from 'vue'
import { cloneDeep, normalizeToArray } from '@maple-design/shared-vue'
import { provideItemPresentation } from '../_components/field-presentation/context'
import Col from '../col'
import MpFormDetails from '../form-details'
import Row from '../row'
import { createRequestGuard } from '../utils/async-request'
import { createNamespace, useValidation } from '../utils/components'
import { provideEmptyValues } from '../utils/empty-value'
import { provideFormErrorDescription } from './error-description'
import { getFormElementId } from './form-id'
import FormItemLabel from './FormItemLabel.vue'
import {
  mapValidateStatusToSemanticStatus,
  resolveFormItemStatus,
  type FormItemValidateStatus,
} from './item-decoration'
import { props, type FormItemValidateTrigger } from './item-props'
import { bindFormItem, useFormItem, type FormItemEventHandlers, type FormItemProvider } from './item-provide'
import { provideFormItemLabel } from './label-context'
import { nestedFeedbackKey, type NestedFeedback } from './nested-feedback'
import { useForm } from './provide'
import { isFormRule } from './rule-validation'
import type { FormItemSlots } from './types'
import { useFormContentHeight } from './use-form-content-height'
import { useFormItemLayout } from './use-form-item-layout'
import { useNativeLabel } from './use-native-label'
import { getValueByPath, setValueByPath } from './utils'
import { hasValidateTrigger } from './validate-trigger'

const { name, n, classes } = createNamespace('form-item')

export default defineComponent({
  name,
  components: {
    FormItemLabel,
    MpFormDetails,
    MpRow: Row,
    MpCol: Col,
  },
  props,
  slots: Object as SlotsType<FormItemSlots>,
  emits: { validate: (_valid: boolean) => true },
  setup(props, { emit }) {
    const slots = useSlots()
    const hasHelpSlot = ref(Boolean(slots.help))
    onBeforeUpdate(() => {
      hasHelpSlot.value = Boolean(slots.help)
    })
    const { form } = useForm()
    const { errorMessage, validate: v, resetValidation } = useValidation()
    const validationTask = createRequestGuard()
    const validationStatus = ref<FormItemValidateStatus>()
    const validationExplicit = ref(false)
    const initialValue = ref<any>()
    const initialValues = new Map<string, any>()
    let fieldMounted = false
    let fieldVersion = 0
    const formItemRef = ref<HTMLElement>()

    const fieldValue = computed(() => getValueByPath(form?.model.value, props.field))
    const emptyPolicy = provideEmptyValues(props, true)
    const presentationState = provideItemPresentation({
      editMode: () => props.editMode,
      readPretty: () => props.readPretty,
      label: computed(() => props.label),
      field: computed(() => props.field),
      message: computed(() => errorMessage.value),
      validate: async (candidate) => (await runValidation({ value: candidate })).valid,
      resetValidation: () => clearValidate(),
    })

    const { hasOuterLabel: parentHasOuterLabel, formItem: parentFormItem } = useFormItem()
    const showLabel = computed(() => !props.noStyle && !props.hideLabel && (!!props.label || !!slots.label))
    const hasOuterLabel = computed(() => (props.noStyle ? parentHasOuterLabel.value : showLabel.value))
    const showAsterisk = computed(() => props.required && !props.hideAsterisk)
    const resolvedLayout = useFormItemLayout(
      () => ({ ...props, hideLabel: !showLabel.value }),
      () => form?.layoutOptions.value ?? {},
      'vertical',
    )
    const {
      layout: mergedLayout,
      contentAlign,
      contentJustify,
      labelAlign,
      labelCol,
      wrapperCol: resolvedWrapperCol,
      labelStyle,
      wrapperStyle,
      wrap: layoutWrap,
      fixedLabel,
      measureLabel,
    } = resolvedLayout
    const contentStyle = computed(() => ({
      '--mp-form-content-align': contentAlign.value,
      '--mp-form-content-justify': contentJustify.value,
      textAlign: contentAlign.value,
      justifyContent: props.contentFlex ? contentJustify.value : undefined,
    }))
    const contentRef = ref<HTMLElement>()
    const labelHeightStyle = useFormContentHeight(
      contentRef,
      () => showLabel.value && mergedLayout.value !== 'vertical',
    )
    const wrapperCol = computed(() => ({
      ...resolvedWrapperCol.value,
      ...(form?.id.value && props.field ? { id: getFormElementId(form.id.value, props.field) } : {}),
    }))
    function setFormItemRef(instance: Element | ComponentPublicInstance | null) {
      formItemRef.value = instance ? (('$el' in instance ? instance.$el : instance) as HTMLElement) : undefined
    }
    const mergedDisabled = computed(() => props.disabled ?? form?.disabled.value ?? false)
    const mergedReadonly = computed(() => props.readonly ?? form?.readonly.value ?? false)
    const mergedSize = computed(() => props.size ?? form?.size.value)
    const mergedRules = computed(() => {
      const source = props.rules ?? form?.rules.value?.[props.field]
      const rules = normalizeToArray(source).filter(isFormRule)

      if (props.required) {
        return [
          (value: any) => !emptyPolicy.isEmpty(value) || `${props.label || props.field || '该项'}不能为空`,
          ...rules,
        ]
      }

      return rules
    })
    watch([() => props.field, mergedRules], () => form?.invalidateSubmitInputs?.(), { deep: true, flush: 'sync' })
    const eventHandlers = computed<FormItemEventHandlers>(() => ({
      onChange: () => validateWithTrigger('change'),
      onInput: () => validateWithTrigger('input'),
      onFocus: () => validateWithTrigger('focus'),
      onBlur: () => validateWithTrigger('blur'),
      onClear: () => validateWithTrigger('clear'),
    }))

    onMounted(() => {
      fieldMounted = true
      captureInitialValue()
      registerCurrentField()
    })

    const displayStatus = computed(() => resolveFormItemStatus(props.validateStatus, validationStatus.value))
    const isExplicitStatus = computed(() => props.validateStatus !== undefined || validationExplicit.value)
    const mergedStatus = computed(() =>
      displayStatus.value === undefined
        ? parentFormItem?.status?.value
        : mapValidateStatusToSemanticStatus(displayStatus.value, { explicit: isExplicitStatus.value }),
    )
    const displayErrorMessage = computed(() => (displayStatus.value === 'danger' ? errorMessage.value : ''))
    const parentFeedback = inject(nestedFeedbackKey, undefined)
    const nestedFeedback: NestedFeedback = reactive(new Map<symbol, string>())
    const feedbackActive = ref(true)
    if (parentFeedback) {
      onActivated(() => {
        feedbackActive.value = true
      })
      onDeactivated(() => {
        feedbackActive.value = false
      })
    }
    const feedbackSource = Symbol('form-item-feedback-source')
    provide(nestedFeedbackKey, nestedFeedback)
    const visibleErrorMessage = computed(() =>
      [...new Set([displayErrorMessage.value, ...nestedFeedback.values()].filter(Boolean))].join('；'),
    )
    watch(
      [() => props.noStyle, visibleErrorMessage, presentationState.readPretty, feedbackActive],
      ([noStyle, message, readPretty, active]) => {
        if (active && noStyle && message && !readPretty) {
          parentFeedback?.set(feedbackSource, message)
        } else {
          parentFeedback?.delete(feedbackSource)
        }
      },
      { immediate: true, flush: 'sync' },
    )
    const helpDescriptionVisible = computed(
      () =>
        !presentationState.readPretty.value &&
        displayStatus.value === 'danger' &&
        !visibleErrorMessage.value &&
        Boolean(props.help || hasHelpSlot.value),
    )
    const { labelId, helpId } = provideFormErrorDescription(
      () => !presentationState.readPretty.value && Boolean(visibleErrorMessage.value),
      () => props.noStyle,
      () => helpDescriptionVisible.value,
      (kind) => ({
        element: contentRef.value,
        text: kind === 'error' ? visibleErrorMessage.value : hasHelpSlot.value ? '' : (props.help ?? ''),
      }),
    )
    const labelContext = provideFormItemLabel({
      generated: labelId,
      noStyle: () => props.noStyle,
      visible: () => showLabel.value,
      target: () => props.for,
    })
    const nativeGroup = labelContext.group
    const nativeTarget = useNativeLabel(contentRef, nativeGroup, `.${n()}:not(.${n('--no-style')})`, () =>
      props.labelComponent === 'label' && !presentationState.readPretty.value && props.for === undefined
        ? labelContext.ownId.value
        : undefined,
    )
    const labelTarget = computed(() =>
      presentationState.readPretty.value ? undefined : (props.for ?? nativeTarget.value),
    )

    const formItemProvider: FormItemProvider = {
      errorMessage: displayErrorMessage,
      disabled: mergedDisabled,
      readonly: mergedReadonly,
      size: mergedSize,
      status: mergedStatus,
      hasOuterLabel,
      feedback: computed(() => (props.feedback ? displayStatus.value : undefined)),
      eventHandlers,
      validateWithTrigger,
    }

    bindFormItem(formItemProvider)

    function captureInitialValue() {
      const name = props.field
      if (!name) {
        initialValue.value = undefined
        return
      }
      if (!initialValues.has(name) && form?.model.value) {
        initialValues.set(name, cloneDeep(getValueByPath(form.model.value, name)))
      }
      initialValue.value = initialValues.get(name)
    }
    watch(() => form?.model.value, captureInitialValue, { flush: 'sync' })

    let active = true
    function validateWithTrigger(trigger: FormItemValidateTrigger) {
      if (!hasValidateTrigger(props.validateTrigger, trigger)) {
        return
      }
      const version = fieldVersion
      nextTick(() => {
        if (active && version === fieldVersion && hasValidateTrigger(props.validateTrigger, trigger)) {
          runValidation()
        }
      })
    }

    async function runValidation(candidate?: { value: unknown }) {
      const isCurrent = validationTask.begin()
      validationStatus.value = mergedRules.value.length ? 'validating' : undefined
      validationExplicit.value = false
      const candidateModel = candidate ? cloneDeep(form?.model.value ?? {}) : form?.model.value
      if (candidate && props.field) {
        setValueByPath(candidateModel, props.field, candidate.value)
      }
      try {
        const valid = await v(mergedRules.value, candidate ? candidate.value : fieldValue.value, {
          model: candidateModel,
          field: props.field,
        })
        if (isCurrent()) {
          validationStatus.value = mergedRules.value.length ? (valid ? 'success' : 'danger') : undefined
          validationExplicit.value = false
        }
        return { valid, isCurrent }
      } catch (error) {
        if (isCurrent()) {
          validationStatus.value = errorMessage.value ? 'danger' : undefined
          validationExplicit.value = false
        }
        throw error
      }
    }

    async function validate() {
      const { valid, isCurrent } = await runValidation()
      if (isCurrent()) {
        emit('validate', valid)
      }
      return valid
        ? undefined
        : {
            field: props.field,
            label: props.label || '',
            value: fieldValue.value,
            type: 'validator',
            isRequiredError: emptyPolicy.isEmpty(fieldValue.value) && props.required,
            message: errorMessage.value,
          }
    }

    function clearValidate() {
      validationTask.invalidate()
      validationStatus.value = undefined
      validationExplicit.value = false
      resetValidation()
    }

    function resetField() {
      presentationState.cancel()
      if (props.field && form?.model.value) {
        setValueByPath(form.model.value, props.field, cloneDeep(initialValue.value))
      }

      clearValidate()
    }

    function setField(data: unknown) {
      if (!data || typeof data !== 'object') {
        return
      }
      const fieldData = data as { value?: unknown; message?: string; status?: FormItemValidateStatus | '' }
      if ('value' in fieldData && props.field && form?.model.value) {
        setValueByPath(form.model.value, props.field, cloneDeep(fieldData.value))
      }
      if ('status' in fieldData || 'message' in fieldData) {
        validationTask.invalidate()
        // Invalidate the rule runner too, before applying the explicit message.
        resetValidation()
        validationStatus.value =
          fieldData.status === '' ? undefined : (fieldData.status ?? (fieldData.message ? 'danger' : undefined))
        validationExplicit.value = Boolean(fieldData.status)
        errorMessage.value = fieldData.message || ''
      }
    }

    const fieldController = {
      get field() {
        return props.field
      },
      validate,
      clearValidate,
      resetField,
      setField,
      getElement: () => formItemRef.value,
    }
    let unregisterField: (() => void) | undefined
    function registerCurrentField() {
      if (props.field) {
        unregisterField = form?.registerField(fieldController)
      }
    }
    function unregisterCurrentField() {
      unregisterField?.()
      unregisterField = undefined
    }
    watch(
      () => props.field,
      () => {
        if (!fieldMounted) {
          return
        }
        fieldVersion++
        unregisterCurrentField()
        presentationState.cancel()
        clearValidate()
        captureInitialValue()
        registerCurrentField()
      },
      { flush: 'sync' },
    )
    onBeforeUnmount(() => {
      parentFeedback?.delete(feedbackSource)
      active = false
      fieldMounted = false
      validationTask.invalidate()
      unregisterCurrentField()
    })

    return {
      itemDivider: form?.itemDivider,
      presentationState,
      labelContextId: labelContext.ownId,
      labelTarget,
      nativeGroup,
      n,
      classes,
      formItemRef,
      setFormItemRef,
      labelRegistry: form,
      labelAlign,
      labelCol,
      wrapperCol,
      labelStyle,
      labelHeightStyle,
      contentRef,
      contentStyle,
      wrapperStyle,
      layoutWrap,
      fixedLabel,
      measureLabel,
      showLabel,
      showAsterisk,
      mergedLayout,
      displayErrorMessage,
      visibleErrorMessage,
      helpDescriptionVisible,
      helpId,
      validate,
      clearValidate,
      resetField,
      resetValidation: clearValidate,
      reset: resetField,
    }
  },
})
</script>
