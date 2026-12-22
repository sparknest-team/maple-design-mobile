<template>
  <section
    ref="panelElement"
    :class="n('panel')"
    :aria-label="label"
    :aria-busy="pending || undefined"
    @keydown="handleKeydown"
  >
    <header :class="n('toolbar')" data-popup-swipe-handle>
      <span role="heading" aria-level="2">{{
        title || (intent === 'input' ? texts.input.value : texts.select.value)
      }}</span>
      <div v-if="headerActions" :class="n('toolbar-center')"><component :is="headerActions" /></div>
      <button
        type="button"
        :class="n('close')"
        :aria-label="closeText"
        :disabled="pending"
        @click="!pending && $emit('cancel')"
      >
        ×
      </button>
    </header>
    <div ref="bodyElement" :class="n('body')" :inert="pending || undefined"><slot /></div>
    <p v-if="count !== undefined" role="status">
      {{ texts.selected.value }} {{ count }}{{ limit ? ` / ${limit}` : '' }}
    </p>
    <p
      v-if="error || auxiliaryFeedback"
      :id="localError && localError === (error || auxiliaryFeedback) ? localId : undefined"
      role="alert"
      :class="n('error')"
    >
      {{ error || auxiliaryFeedback }}
    </p>
    <span v-if="localError && localError !== (error || auxiliaryFeedback)" :id="localId" hidden>{{ localError }}</span>
    <footer v-if="clearable || needConfirm || auxiliaryActions" :class="n('footer')">
      <Button
        v-if="clearable"
        :class="n('clear')"
        variant="text"
        :aria-label="clearText"
        :title="clearText"
        :disabled="disabled || pending"
        @click="$emit('clear', $event)"
      >
        <template #icon><IconTrashCan aria-hidden="true" /></template>
      </Button>
      <div :class="n('auxiliary')"><component :is="auxiliaryActions" v-if="auxiliaryActions" /></div>
      <Button
        v-if="needConfirm"
        status="primary"
        variant="default"
        :loading="pending"
        :disabled="disabled"
        @mousedown.prevent
        @click="!pending && $emit('confirm', $event)"
        >{{ confirmText }}</Button
      >
    </footer>
  </section>
</template>
<script setup lang="ts">
import { computed, provide, ref, shallowRef } from 'vue'
import { IconTrashCan } from '@maple-design/icons-vue'
import ButtonComponent from '../../button/base'
import type { WithNativeListeners } from '../../_utils/native-listener-types'
import { provideEditorErrorDescription } from '../../form/error-description'
import { injectLocaleProvider } from '../../locale-provider/provide'
import { createNamespace } from '../../utils/components'
import { fieldEditorBoundary, fieldEditorPanel } from './context'
import { fieldGlobalText as t } from './default-texts'
import {
  editorAuxiliaryActions,
  editorAuxiliaryFeedback,
  editorHeaderActions,
  editorSelectionActions,
} from './editor-actions'
import { isolateEditorForm } from './form-bridge'
import { useFieldTexts } from './texts'

const Button = ButtonComponent as WithNativeListeners<typeof ButtonComponent, 'onMousedown'>

const props = defineProps<{
  popupContainer?: string | HTMLElement | false
  clearable?: boolean
  deferEscape?: boolean
  title?: string
  intent?: 'input' | 'select'
  label?: string
  pending?: boolean
  disabled?: boolean
  needConfirm?: boolean
  error?: string
  count?: number
  limit?: number
}>()
const emit = defineEmits<{ confirm: [event?: Event]; cancel: []; clear: [event: MouseEvent] }>()
provide(editorSelectionActions, {
  get popupContainer() {
    return props.popupContainer
  },
  get clearable() {
    return props.clearable
  },
  get disabled() {
    return props.disabled
  },
  get pending() {
    return props.pending
  },
  get error() {
    return props.error
  },
  clear: (event) => emit('clear', event),
  confirm: (event) => emit('confirm', event),
})
function handleKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape') {
    return
  }
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || props.pending) {
    event.stopPropagation()
    return
  }
  if (props.deferEscape) {
    return
  }
  event.stopPropagation()
  emit('cancel')
}
defineOptions({ name: createNamespace('field-editor-panel').name })
const { n } = createNamespace('field-presentation')
const headerActions = shallowRef<() => import('vue').VNodeChild>()
provide(editorHeaderActions, headerActions)
const auxiliaryActions = shallowRef<() => import('vue').VNodeChild>()
provide(editorAuxiliaryActions, auxiliaryActions)
const auxiliaryFeedback = shallowRef<string>()
provide(editorAuxiliaryFeedback, auxiliaryFeedback)
provide(fieldEditorBoundary, true)
provide(fieldEditorPanel, true)
isolateEditorForm()
const { t: translate } = injectLocaleProvider()
const confirmText = computed(() => translate?.('pickerConfirmButtonText') ?? t('pickerConfirmButtonText'))
const texts = useFieldTexts()
const closeText = texts.close
const clearText = texts.clear
const panelElement = ref<HTMLElement>()
const { localId, text: localError } = provideEditorErrorDescription(
  () => panelElement.value,
  () => props.popupContainer,
)
const bodyElement = ref<HTMLElement>()
defineExpose({
  focus: () => {
    const selector =
      'input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), [tabindex="0"]:not([disabled]), button:not([disabled])'
    const target =
      bodyElement.value?.querySelector<HTMLElement>(selector) ??
      panelElement.value?.querySelector<HTMLElement>(selector)
    target?.focus({ preventScroll: true })
  },
  blur: () => {
    const panel = panelElement.value
    const active = (panel?.getRootNode() as Document | ShadowRoot | undefined)?.activeElement
    if (active && panel?.contains(active)) {
      ;(active as HTMLElement).blur?.()
    }
  },
})
void props
</script>
