import { inject, onBeforeUnmount, watchEffect, type InjectionKey, type VNodeChild } from 'vue'
import type { CompatibleShallowRef as ShallowRef } from '../../_utils/compatible-shallow-ref'

/** Nested selection dialogs share the outer field's draft and commit lifecycle. */
export const editorSelectionActions: InjectionKey<{
  readonly popupContainer?: string | HTMLElement | false
  readonly clearable?: boolean
  readonly disabled?: boolean
  readonly pending?: boolean
  readonly error?: string
  clear: (event: MouseEvent) => void
  confirm: (event?: Event) => void
}> = Symbol('editor-selection-actions')

/** The editor host owns one toolbar; a field can contribute centered header controls. */
export const editorHeaderActions: InjectionKey<ShallowRef<(() => VNodeChild) | undefined>> =
  Symbol('editor-header-actions')

/** The editor host owns one footer; a field can contribute its auxiliary actions. */
export const editorAuxiliaryActions: InjectionKey<ShallowRef<(() => VNodeChild) | undefined>> =
  Symbol('editor-auxiliary-actions')

/** Keep panel validation visible above the host footer, outside scrolling content. */
export const editorAuxiliaryFeedback: InjectionKey<ShallowRef<string | undefined>> = Symbol('editor-auxiliary-feedback')

export function useEditorFeedback(message: () => string | undefined) {
  const feedback = inject(editorAuxiliaryFeedback, undefined)
  watchEffect(() => {
    if (feedback) {
      feedback.value = message() || undefined
    }
  })
  onBeforeUnmount(() => {
    if (feedback) {
      feedback.value = undefined
    }
  })
  return Boolean(feedback)
}
