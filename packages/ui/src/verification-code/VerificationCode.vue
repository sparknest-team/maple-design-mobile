<template>
  <div
    v-bind="$attrs"
    ref="rootEl"
    :aria-describedby="describeError($attrs['aria-describedby'])"
    :class="
      classes(
        n(),
        n(`--size-${mergedSize}`),
        n(`--align-${resolvedAlign}`),
        [mergedStatus, n(`--status-${mergedStatus}`)],
        [isCompact, n('--compact')],
      )
    "
    :style="
      gutter === undefined
        ? undefined
        : { '--mp-verification-code-gutter': typeof gutter === 'number' ? gutter + 'px' : gutter }
    "
    role="group"
    :aria-label="ariaLabel"
    @paste="handlePaste"
    @click="handleClick"
    @compositionstart="composing = true"
    @compositionend="composing = false"
  >
    <div :class="n('cells')" dir="ltr">
      <template v-for="(_, index) in lengthValue" :key="index">
        <div :class="n('cell')" :data-index="index">
          <Input
            :ref="(el) => setInputRef(el, index)"
            edit-mode="direct"
            :model-value="display(index)"
            :size="mergedSize"
            :variant="variant"
            :status="mergedStatus"
            :hint="false"
            :clearable="false"
            :disabled="mergedDisabled"
            :readonly="mergedReadonly"
            :error="mergedError"
            :ariaLabel="ariaLabel ? `${ariaLabel} ${index + 1}/${lengthValue}` : undefined"
            v-bind="{
              inputmode: resolvedType === 'digit' ? 'numeric' : 'text',
              autocomplete: 'off',
              'aria-invalid': $attrs['aria-invalid'] as AriaAttributes['aria-invalid'],
            }"
            @input="(value, event) => handleInput(index, value, event)"
            @keydown="(event) => handleKeydown(index, event)"
            @focus="(event) => handleFocus(index, event)"
            @blur="handleBlur"
          />
        </div>
        <SeparatorValue v-if="index < lengthValue - 1" :index="index" />
      </template>
    </div>
  </div>
</template>
<script setup lang="ts">
import {
  Comment,
  computed,
  h,
  nextTick,
  onActivated,
  onDeactivated,
  onMounted,
  onScopeDispose,
  provide,
  ref,
  useSlots,
  type AriaAttributes,
  type ComponentPublicInstance,
} from 'vue'
import { provideFormErrorDescriptionBoundary, useFormErrorDescription } from '../form/error-description'
import type { InputInstance } from '../input'
import Input from '../input/base'
import { oneTimeCodeKey } from '../input/context'
import { createNamespace } from '../utils/components'
import { useVerificationForm } from './form-adapter'
import { verificationCodeProps } from './props'
import type { VerificationCodeEmits, VerificationCodeSlots } from './types'

defineOptions({ name: createNamespace('verification-code').name, inheritAttrs: false })
const { describe: describeError } = useFormErrorDescription()
provideFormErrorDescriptionBoundary()
provide(oneTimeCodeKey, true)
const props = defineProps(verificationCodeProps)
const emit = defineEmits<VerificationCodeEmits>()
defineSlots<VerificationCodeSlots>()
const slots = useSlots()
const { n, classes } = createNamespace('verification-code')
const { mergedDisabled, mergedReadonly, mergedError, mergedSize, mergedStatus, eventHandlers } =
  useVerificationForm(props)
const rootEl = ref<HTMLElement>()
const inputs = ref<Array<InputInstance | null>>([])
const inner = ref(props.defaultValue)
const composing = ref(false)
const focused = ref(false)
let alive = true
let generation = 0
const suspend = () => {
  alive = false
  generation++
  composing.value = false
  focused.value = false
}
onScopeDispose(suspend)
onDeactivated(suspend)
onActivated(() => {
  alive = true
})
function afterRender(callback: () => void) {
  const current = generation
  nextTick(() => {
    if (alive && current === generation) {
      callback()
    }
  })
}
const lengthValue = computed(() => (Number.isInteger(props.length) && props.length > 0 ? props.length : 6))
const resolvedType = computed(() => (['digit', 'text', 'alphanumeric'].includes(props.type) ? props.type : 'digit'))
const resolvedAlign = computed(() => (['start', 'center', 'end'].includes(props.align) ? props.align : 'center'))
const isCompact = computed(() => props.gutter === 0 || props.gutter === '0' || props.gutter === '0px')
const filter = (value: string) =>
  resolvedType.value === 'digit'
    ? value.replace(/\D/g, '')
    : resolvedType.value === 'alphanumeric'
      ? value.replace(/[^a-z0-9]/gi, '')
      : value
const value = computed(() =>
  Array.from(filter(props.modelValue === null ? '' : (props.modelValue ?? inner.value)))
    .slice(0, lengthValue.value)
    .join(''),
)
const chars = computed(() => Array.from(value.value))
const blocked = computed(() => mergedDisabled.value || mergedReadonly.value)
const display = (index: number) =>
  chars.value[index] ? (props.masked ? Array.from(props.maskSymbol)[0] || '•' : chars.value[index]) : ''
const SeparatorValue = ({ index }: { index: number }) => {
  const content =
    slots.separator?.({ index, character: chars.value[index] ?? '' }) ??
    props.separator?.(index, chars.value[index] ?? '')
  const visible = (Array.isArray(content) ? content : [content]).some(
    (node) =>
      node != null &&
      node !== false &&
      node !== '' &&
      (typeof node !== 'object' || !('type' in node) || node.type !== Comment),
  )
  return visible ? h('span', { class: n('separator') }, [content]) : null
}
function setInputRef(el: Element | ComponentPublicInstance | null, index: number) {
  inputs.value[index] = el as InputInstance | null
}
function selectFocused(input: InputInstance | null | undefined) {
  const element = input?.inputRef
  if (element && element.ownerDocument.activeElement === element) {
    input?.select()
  }
}
function focus(index = Math.min(chars.value.length, lengthValue.value - 1)) {
  if (mergedDisabled.value || !alive) {
    return
  }
  const target = inputs.value[Math.max(0, Math.min(index, lengthValue.value - 1))]
  target?.focus()
  afterRender(() => {
    if (alive) {
      selectFocused(target)
    }
  })
}
function blur() {
  inputs.value.forEach((input) => input?.blur())
}
function restore() {
  inputs.value.forEach((input, index) => {
    if (input?.inputRef) {
      input.inputRef.value = display(index)
    }
  })
}
function submit(next: string, index: number, event?: Event) {
  if (blocked.value || next === value.value) {
    afterRender(restore)
    return
  }
  const previous = value.value
  if (event) {
    emit('input', Array.from(next)[index] ?? '', index, event)
    eventHandlers.value?.onInput?.(event)
  }
  if (props.modelValue === undefined) {
    inner.value = next
  }
  emit('update:modelValue', next)
  emit('change', next)
  eventHandlers.value?.onChange?.(event)
  afterRender(() => {
    if (!alive) {
      return
    }
    restore()
    if (value.value === next && next !== previous && Array.from(next).length === lengthValue.value) {
      emit('finish', next)
    }
  })
}
function reset() {
  if (!composing.value) {
    submit('', 0)
  }
}
function replace(index: number, text: string, event: Event) {
  const target = Math.min(index, chars.value.length)
  const next = [...chars.value]
  let cursor = target
  for (const char of Array.from(filter(text))) {
    if (cursor >= lengthValue.value) {
      break
    }
    const result = props.formatter?.(char, cursor, next.join(''))
    if (result === false) {
      continue
    }
    const formatted = typeof result === 'string' ? Array.from(filter(result))[0] : char
    if (!formatted) {
      continue
    }
    next[cursor++] = formatted
  }
  const proposal = next.join('')
  submit(proposal, target, event)
  afterRender(() => {
    if (alive && value.value === proposal && cursor > target) {
      focus(Math.min(cursor, lengthValue.value - 1))
    }
  })
}
function handleInput(index: number, text: string, event: Event) {
  if (blocked.value) {
    afterRender(restore)
    return
  }
  // Input emits only after composition is committed.
  if (text === '') {
    const next = [...chars.value]
    next.splice(index, 1)
    submit(next.join(''), index, event)
  } else {
    const inputEvent = event as InputEvent
    const data = inputEvent.data
    // A caret after an existing character must still replace this cell.
    // Autofill and composition may supply a whole code instead.
    const singleInsertion =
      event.type === 'input' && inputEvent.inputType === 'insertText' && data != null && Array.from(data).length === 1
    const compositionCommit = event.type === 'compositionend'
    replace(index, data && (props.masked || singleInsertion || compositionCommit) ? data : text, event)
  }
}
function handlePaste(event: ClipboardEvent) {
  event.preventDefault()
  if (blocked.value || composing.value || !props.allowPaste) {
    return
  }
  const raw = event.clipboardData?.getData('text') ?? ''
  const text = filter(props.pasteTransform ? props.pasteTransform(raw) : raw)
  emit('paste', text, event)
  const cell = (event.target as Element | null)?.closest?.('[data-index]')
  replace(Number(cell?.getAttribute('data-index') ?? 0), text, event)
}
function handleKeydown(index: number, event: KeyboardEvent) {
  if (mergedDisabled.value || composing.value || event.isComposing || event.keyCode === 229) {
    return
  }
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    focus(index + (event.key === 'ArrowLeft' ? -1 : 1))
    return
  }
  if (mergedReadonly.value || !['Backspace', 'Delete'].includes(event.key)) {
    return
  }
  event.preventDefault()
  const target = event.key === 'Backspace' && !chars.value[index] ? Math.max(index - 1, 0) : index
  const next = [...chars.value]
  next.splice(target, 1)
  submit(next.join(''), target, event)
  afterRender(() => {
    if (alive) {
      focus(target)
    }
  })
}
function handleFocus(index: number, event: FocusEvent) {
  if (!focused.value) {
    focused.value = true
    emit('focus', event)
    eventHandlers.value?.onFocus?.(event)
  }
  afterRender(() => {
    if (alive) {
      selectFocused(inputs.value[index])
    }
  })
}
function handleBlur(event: FocusEvent) {
  if (event.relatedTarget && rootEl.value?.contains(event.relatedTarget as Node)) {
    return
  }
  if (focused.value) {
    focused.value = false
    emit('blur', event)
    eventHandlers.value?.onBlur?.(event)
  }
}
function handleClick(event: MouseEvent) {
  if (!mergedDisabled.value) {
    emit('click', event)
  }
}
onMounted(() => {
  if (props.autofocus) {
    focus()
  }
})
defineExpose({ focus, blur, reset })
</script>
