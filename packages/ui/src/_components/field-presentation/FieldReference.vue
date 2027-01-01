<template>
  <div
    v-if="openTriggerTarget === 'icon'"
    ref="iconRoot"
    v-bind="$attrs"
    :aria-busy="loading || undefined"
    :class="[n('reference'), n('reference--icon')]"
  >
    <PendingFeedback :loading="loading" /><span :class="!text ? n('reference-placeholder') : undefined">{{
      text || placeholder || '—'
    }}</span>
    <button
      :id="id"
      ref="button"
      :class="n('open-trigger')"
      type="button"
      :disabled="mergedDisabled"
      :aria-label="label || placeholder || selectText"
      :aria-labelledby="typeof $attrs['aria-labelledby'] === 'string' ? $attrs['aria-labelledby'] : undefined"
      :aria-describedby="describeError($attrs['aria-describedby'])"
      :aria-expanded="open"
      aria-haspopup="dialog"
      @click="activate"
    >
      <IconRight aria-hidden="true" />
    </button>
  </div>
  <div
    v-else
    v-bind="$attrs"
    :id="id"
    ref="reference"
    role="button"
    :tabindex="mergedDisabled ? undefined : (($attrs.tabindex as number | string | undefined) ?? 0)"
    :aria-disabled="mergedDisabled ? 'true' : undefined"
    :aria-busy="loading || undefined"
    :class="n('reference')"
    :aria-label="label"
    :aria-describedby="describeError($attrs['aria-describedby'])"
    :aria-expanded="open"
    aria-haspopup="dialog"
    data-field-reference="popup"
    @click="activate"
    @keydown="onKeydown"
  >
    <PendingFeedback :loading="loading" /><span :class="!text ? n('reference-placeholder') : undefined">{{
      text || placeholder || '—'
    }}</span>
    <IconRight aria-hidden="true" />
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { IconRight } from '@maple-design/icons-vue'
import { fieldsetDisablesControl, useFieldsetDisabled } from '../../_utils/use-fieldset-disabled'
import { useFormErrorDescription } from '../../form/error-description'
import { createNamespace } from '../../utils/components'
import PendingFeedback from '../pending-feedback/PendingFeedback.vue'
import { useFieldTexts } from './texts'

defineOptions({ name: createNamespace('field-reference').name, inheritAttrs: false })
const { describe: describeError } = useFormErrorDescription()
const { select: selectText } = useFieldTexts()
const props = defineProps<{
  openTriggerTarget?: 'field' | 'icon'
  id?: string
  disabled?: boolean
  loading?: boolean
  label?: string
  text?: string
  placeholder?: string
  open?: boolean
}>()
const emit = defineEmits<{ open: [] }>()
const { n } = createNamespace('field-presentation')
const reference = ref<HTMLDivElement>()
const iconRoot = ref<HTMLDivElement>()
const button = ref<HTMLButtonElement>()
const controlEl = computed(() => reference.value ?? button.value ?? iconRoot.value)
const disabledByFieldset = useFieldsetDisabled(controlEl)
const mergedDisabled = computed(() => Boolean(props.disabled || disabledByFieldset.value))
function activate() {
  if (mergedDisabled.value || fieldsetDisablesControl(controlEl.value)) {
    return
  }
  emit('open')
}
function onKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || mergedDisabled.value || fieldsetDisablesControl(controlEl.value)) {
    return
  }
  if (event.key === 'Enter' || event.key === ' ' || event.key === 'F2') {
    event.preventDefault()
    emit('open')
  }
}
defineExpose({ focus: () => (reference.value ?? button.value)?.focus({ preventScroll: true }) })
</script>
