import type { AriaAttributes, InputHTMLAttributes, TextareaHTMLAttributes } from 'vue'
import type { WithNativeAttributes } from '../_utils/native-listener-types'

const nativeKeys = [
  'id',
  'name',
  'title',
  'lang',
  'dir',
  'list',
  'dirname',
  'wrap',
  'cols',
  'size',
  'form',
  'autocomplete',
  'autofocus',
  'minlength',
  'maxlength',
  'pattern',
  'required',
  'readonly',
  'disabled',
  'tabindex',
  'inputmode',
  'spellcheck',
  'autocorrect',
  'autocapitalize',
  'min',
  'max',
  'step',
  'role',
  'onFocusin',
  'onFocusout',
  'onBeforeinput',
  'onInvalid',
  'onKeypress',
  'onKeyup',
  'onCopy',
  'onCut',
  'onPaste',
  'onCompositionstart',
  'onCompositionupdate',
  'onCompositionend',
  'onSelect',
] as const
const nativeKeySet = new Set<string>(nativeKeys)

type FieldAttributes = InputHTMLAttributes & TextareaHTMLAttributes
export type WithNativeFieldAttributes<C extends abstract new (...args: never[]) => { $props: object }> =
  WithNativeAttributes<
    C,
    Exclude<
      Extract<keyof FieldAttributes, (typeof nativeKeys)[number] | keyof AriaAttributes>,
      keyof InstanceType<C>['$props']
    >,
    FieldAttributes
  >

export function splitInputAttrs(attrs: Record<string, unknown>, extraNativeKeys: readonly string[] = []) {
  // Vue tracks property reads on its attrs proxy; Object.entries reads nothing when it is empty.
  // Subscribe even in that state so later fallthrough attributes invalidate computed splits.
  void attrs.id
  const native: Record<string, unknown> = {}
  const root: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(attrs)) {
    const eventKey = key.startsWith('on') ? key.replace(/(?:Once|Capture|Passive)+$/, '') : key
    const target =
      nativeKeySet.has(eventKey) ||
      extraNativeKeys.includes(eventKey) ||
      key.startsWith('aria-') ||
      key.startsWith('data-')
        ? native
        : root
    target[key] = value
  }
  return { native, root }
}

/** Capture before normalization; restore selections including position zero. */
export function captureInputSelection(input: HTMLInputElement | HTMLTextAreaElement) {
  const { selectionStart: start, selectionEnd: end, selectionDirection: direction, value } = input
  return (nextValue: string) => {
    if (input.value !== nextValue) {
      input.value = nextValue
    }
    if (start == null || end == null || value === nextValue) {
      return
    }
    const suffix = value.slice(end)
    const prefix = value.slice(0, start)
    if (input.value !== nextValue) {
      input.value = nextValue
    }
    const nextEnd =
      suffix && nextValue.endsWith(suffix) ? nextValue.length - suffix.length : Math.min(end, nextValue.length)
    const nextStart = nextValue.startsWith(prefix) ? Math.min(start, nextEnd) : Math.max(0, nextEnd - (end - start))
    input.setSelectionRange(nextStart, nextEnd, direction ?? undefined)
  }
}
