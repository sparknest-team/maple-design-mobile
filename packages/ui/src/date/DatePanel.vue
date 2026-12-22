<template>
  <div
    :class="
      classes(
        n('layout'),
        [Boolean(hostActions), n('layout--embedded')],
        [!hostActions, n('layout--standalone')],
        [isRange, n('layout--range')],
        [options.showTime, n('layout--time')],
        [String(options.type) === 'week', n('layout--week')],
      )
    "
  >
    <div :class="n('main')">
      <div v-if="!hostHeader && showModeSwitch" :class="n('header')">
        <DatePanelModeSwitch
          :show-quick="quick.enabled.value"
          :quick-open="quick.open.value"
          :quick-disabled="blocked"
          :endpoint-mode="isEndpointMode"
          :active-endpoint="activeIndex === 1 ? 1 : 0"
          :locked="endpointLocks"
          @select-quick="quick.openQuick"
          @select-custom="quick.closeQuick"
          @select-endpoint="selectEndpoint"
        />
      </div>
      <div v-if="quick.enabled.value && quick.open.value" :class="n('quick-body')">
        <DateRangeQuickPanel />
      </div>
      <DatePanelContent
        v-else
        v-bind="$attrs"
        :options="options"
        :range="isRange"
        :value="tools.displayValue.value"
        :picker-value="tools.pickerValue.value"
        :can-confirm="selection.canConfirm.value"
        @navigate="tools.navigate"
        @select="selectInteraction"
        @confirm="confirm()"
      >
        <template v-for="name in forwardedSlots" #[name]="scope"><slot :name="name" v-bind="scope || {}" /></template>
      </DatePanelContent>
      <div v-if="options.type === 'quarter' && $slots.extra" :class="n('quarter-extra')">
        <slot name="extra" />
      </div>
      <slot v-else name="extra" />
      <DatePanelActions
        v-if="!hostActions"
        :show-now="footerShowNow"
        :show-confirm="options.disableConfirm === false || quick.open.value || quick.pending.value"
        :now-disabled="nowDisabled"
        :can-confirm="selection.canConfirm.value"
        @select-now="selectNow"
        @confirm="confirm()"
      >
        <template v-if="$slots.actions" #default="scope"><slot name="actions" v-bind="scope" /></template>
      </DatePanelActions>
    </div>
  </div>
</template>
<script setup lang="ts">
import {
  computed,
  h,
  inject,
  nextTick,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  provide,
  useSlots,
  watch,
  type PropType,
} from 'vue'
import {
  editorAuxiliaryActions,
  editorHeaderActions,
  editorSelectionActions,
} from '../_components/field-presentation/editor-actions'
import {
  provideRangeEndpointActivation,
  provideRangePanel,
  provideRangeWheelNow,
} from '../_components/picker-field/range-field-context'
import { useFieldValue } from '../_components/picker-field/use-field-value'
import Message, { type MessageReturn } from '../message'
import { createNamespace } from '../utils/components'
import { resolveEmptyValue } from '../utils/empty-value'
import type { PopupContainer } from '../utils/popup-container'
import { useId } from '../utils/vue-compat'
import { currentDateValue, provideDateCurrent } from './date-current'
import { provideDateLocale, scopeDateOptions } from './date-locale'
import { isDateEndpointSelectionValid, isDateSelectionValid } from './date-rules'
import { dateEventPayload, dateValueFormat, outputDateValue, parseDateValue } from './date-value'
import DatePanelActions from './DatePanelActions.vue'
import DatePanelModeSwitch from './DatePanelModeSwitch.vue'
import DateRangeQuickPanel from './DateRangeQuickPanel.vue'
import { normalizeDateRange } from './normalize-date-range'
import type { DatePanelOptions } from './panel-state'
import { simultaneousDateLayout } from './presentation/calendar-layout'
import DatePanelContent from './presentation/DatePanelContent.vue'
import { useDateLocale } from './presentation/use-date-locale'
import { usePanelActionsLocale } from './presentation/use-panel-actions-locale'
import { useRangeQuickSelection } from './range-quick-selection'
import { useRangeRenderer } from './range-renderer'
import { useDatePanelTools } from './use-date-panel-tools'
import { useDateSelection } from './use-date-selection'
import { dateWheelDraft } from './wheel-draft'

defineOptions({ name: createNamespace('date-panel').name, inheritAttrs: false })
const props = defineProps({
  options: {
    type: Object as PropType<
      DatePanelOptions & {
        popupContainer?: PopupContainer
      }
    >,
    required: true,
  },
  range: Boolean,
  endpointEditor: Boolean,
})
const emit = defineEmits([
  'update:modelValue',
  'change',
  'select',
  'confirm',
  'update:pickerValue',
  'picker-value-change',
  'select-shortcut',
  'draft-initialize',
])
const { n, classes } = createNamespace('date-panel')
const language = useDateLocale()
const { orderErrorText } = usePanelActionsLocale()
const options = computed(() => scopeDateOptions(props.options, language.value, props.options.dayStartOfWeek ?? 0))
provideDateLocale(() => options.value)
const hostActions = inject(editorAuxiliaryActions, undefined)
const hostHeader = inject(editorHeaderActions, undefined)
const hostSelection = inject(editorSelectionActions, undefined)
const rangeRenderer = useRangeRenderer()
const quickPopupContainer = computed(() => hostSelection?.popupContainer ?? props.options.popupContainer)
provide(simultaneousDateLayout, !hostActions)
const slots = useSlots()
const forwardedSlots = computed(() => Object.keys(slots).filter((name) => name !== 'actions' && name !== 'extra'))
const rangeIndex = provideRangePanel()
const endpointActivation = provideRangeEndpointActivation()
if (props.endpointEditor) {
  // A new field editor session always starts at the first editable endpoint.
  const locked = options.value.disabled
  rangeIndex.value = Array.isArray(locked) && locked[0] && !locked[1] ? 1 : 0
}
const activeIndex = computed(() => {
  const index = rangeIndex.value === 1 ? 1 : 0
  const locked = options.value.disabled
  return Array.isArray(locked) && locked[index] && !locked[index ^ 1] ? index ^ 1 : index
})
provideDateCurrent(() => options.value.showCurrent !== false)
const isRange = computed(() => props.range || Boolean(options.value.range))
const model = useFieldValue<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>({
  value: () => options.value.modelValue,
  defaultValue: () => options.value.defaultValue ?? (isRange.value || options.value.multiple ? [] : undefined),
})
const blocked = computed(() =>
  Boolean(
    options.value.readonly ||
    (Array.isArray(options.value.disabled) ? options.value.disabled.every(Boolean) : options.value.disabled),
  ),
)
const selection = useDateSelection({
  emptyValue: () =>
    resolveEmptyValue<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>(
      options.value,
      props.range || options.value.multiple ? [] : undefined,
    ),
  value: () => model.value.value,
  rules: () => options.value,
  range: () => isRange.value,
  allowReversedDraft: () => isRange.value,
  validate: props.endpointEditor
    ? (value) => isDateEndpointSelectionValid(value, options.value, activeIndex.value)
    : undefined,
  multiple: () => Boolean(options.value.multiple),
  blocked: () => blocked.value,
  disabledParts: () => (Array.isArray(options.value.disabled) ? options.value.disabled : []),
  onSelect: (value) => {
    const payload = dateEventPayload(value, options.value)
    emit('select', value, payload.dates, payload.texts)
  },
  onCommit: (value) => {
    model.setValue(value)
    const payload = dateEventPayload(value, options.value)
    emit('update:modelValue', value)
    emit('change', value, payload.dates, payload.texts)
  },
  onConfirm: () => {
    const value = selection.draft.value
    const payload = dateEventPayload(value, options.value)
    emit('confirm', value, payload.dates, payload.texts)
  },
})
const isPeriodPicker = computed(
  () =>
    !options.value.showTime &&
    (options.value.type === 'year' || options.value.type === 'month' || options.value.type === 'quarter'),
)
function initializeWheelDraft() {
  if (
    options.value.type === 'week' ||
    (!isPeriodPicker.value && options.value.interactiveMode !== 'picker') ||
    (!isPeriodPicker.value && isRange.value && options.value.rangeGrouping !== 'endpoint') ||
    options.value.multiple ||
    blocked.value
  ) {
    return
  }
  const next = dateWheelDraft(selection.draft.value, options.value, isRange.value)
  if (next !== selection.draft.value && selection.initialize(next)) {
    emit('draft-initialize', next)
  }
}
onMounted(initializeWheelDraft)
watch([() => options.value, () => blocked.value, () => model.value.value], initializeWheelDraft, {
  flush: 'post',
})
const tools = useDatePanelTools({
  options: () => {
    if (!props.endpointEditor || !isRange.value) {
      return options.value
    }
    const value = Array.isArray(selection.draft.value) ? selection.draft.value[0] : undefined
    let start = parseDateValue(value, options.value)
    if (!start) {
      return options.value
    }
    const minimum = parseDateValue(options.value.min, options.value)
    const maximum = parseDateValue(options.value.max, options.value)
    if (minimum && start.valueOf() < minimum.valueOf()) {
      start = minimum
    }
    if (maximum && start.valueOf() > maximum.valueOf()) {
      start = maximum
    }
    return { ...options.value, defaultPickerValue: [outputDateValue(start.toDate(), options.value)] }
  },
  range: () => isRange.value,
  value: () => selection.draft.value,
  blocked: () => blocked.value,
  valid: selection.valid,
  select: (value) => {
    if (props.endpointEditor && options.value.rangeGrouping === 'endpoint' && Array.isArray(value)) {
      const next = Array.isArray(selection.draft.value) ? [...selection.draft.value] : [undefined, undefined]
      next[activeIndex.value] = value[activeIndex.value]
      return selection.select(next, options.value.disableConfirm !== false && !quick.pending.value)
    }
    return selection.select(value, options.value.disableConfirm !== false && !quick.pending.value)
  },
  onShortcut: (shortcut) => emit('select-shortcut', shortcut),
  onNavigate: (value) => {
    const payload = dateEventPayload(value, options.value)
    emit('update:pickerValue', value)
    emit('picker-value-change', value, payload.dates, payload.texts)
  },
})

const orderMessageId = `mp-date-order-${useId()}`
let orderMessageHandle: MessageReturn | undefined
function closeOrderMessage() {
  orderMessageHandle?.close()
  orderMessageHandle = undefined
}
function notifyOrderMessage(text: string) {
  if (!text) {
    closeOrderMessage()
    return
  }
  orderMessageHandle = Message.warning({
    id: orderMessageId,
    content: text,
    resetOnUpdate: true,
    popupContainer: quickPopupContainer.value,
  })
}

function select(value: Date | string | number | (Date | string | number | null | undefined)[] | null | undefined) {
  tools.endPreview()
  const isReversed = reversed(value)
  if (isReversed && selection.editable(value)) {
    quick.pending.value = true
  }
  const accepted = selection.select(value, options.value.disableConfirm !== false && !quick.pending.value)
  if (accepted && isReversed) {
    notifyOrderMessage(orderErrorText(Boolean(options.value.showTime)))
  }
  return accepted
}

function selectInteraction(value: DatePanelOptions['modelValue'], part?: 'date' | 'time') {
  const { exchangeTime, disabled } = options.value
  const locked = Array.isArray(disabled) && disabled.some(Boolean)
  if ((!part && exchangeTime === undefined) || locked || !reversed(value)) {
    return select(value)
  }
  const previousIndex = activeIndex.value
  const sorted = normalizeDateRange(value, { ...options.value, exchangeTime: exchangeTime ?? part !== 'date' })
  const accepted = select(sorted)
  if (accepted && part && !reversed(sorted)) {
    rangeIndex.value = 1 - previousIndex
  }
  return accepted
}

const quick = useRangeQuickSelection(
  options,
  computed(
    () => isRange.value && !props.endpointEditor && options.value.type !== 'week' && options.value.type !== 'quarter',
  ),
  blocked,
  selection,
  tools.endPreview,
  tools.preview,
  (candidate) => isDateSelectionValid(candidate, options.value, isRange.value, Boolean(options.value.multiple)),
  (shortcut, candidate) => {
    tools.revealSelection(candidate)
    emit('select-shortcut', shortcut)
  },
)
function closeQuick() {
  quick.closeQuick()
}

const rendersRangeContent = computed(() => Boolean(props.range && !options.value.range && rangeRenderer))
const isEndpointMode = computed(() => rendersRangeContent.value && options.value.rangeGrouping === 'endpoint')
const showModeSwitch = computed(() => isEndpointMode.value || quick.enabled.value)
const endpointLocks = computed(() => {
  const raw = options.value.disabled
  if (Array.isArray(raw)) {
    return [Boolean(raw[0]), Boolean(raw[1])]
  }
  return [false, false]
})
function navigateToEndpoint(index: 0 | 1) {
  const opts = options.value
  if (isPeriodPicker.value || (opts.interactiveMode === 'picker' && opts.type !== 'week')) {
    return
  }
  const current = Array.isArray(selection.draft.value) ? selection.draft.value[index] : undefined
  const point = parseDateValue(current, opts)
  if (!point) {
    return
  }
  const targetType = opts.type ?? 'date'
  const unit =
    !opts.showTime && (targetType === 'year' || targetType === 'month' || targetType === 'quarter') ? 'year' : 'month'
  const start = point.startOf(unit)
  tools.navigate([outputDateValue(start.toDate(), opts), outputDateValue(start.add(1, unit).toDate(), opts)])
}
function selectEndpoint(index: 0 | 1) {
  if (endpointLocks.value[index]) {
    return
  }
  closeQuick()
  rangeIndex.value = index
  endpointActivation.value += 1
  navigateToEndpoint(index)
}

const showNow = computed(
  () =>
    !options.value.multiple &&
    (!isRange.value || Boolean(options.value.showTime)) &&
    options.value.showNowButton !== false,
)
function nowCandidate(): Date | string | number | (Date | string | number | null | undefined)[] | null | undefined {
  const now = currentDateValue({ ...options.value, format: undefined })
  if (!isRange.value) {
    return now
  }
  if (!options.value.showTime || now === undefined) {
    return undefined
  }
  const nowPoint = parseDateValue(now, options.value)
  if (!nowPoint) {
    return undefined
  }
  const next = Array.isArray(selection.draft.value) ? [...selection.draft.value] : [undefined, undefined]
  const existingPoint = parseDateValue(next[activeIndex.value], options.value)
  if (existingPoint) {
    const text = `${existingPoint.format('YYYY-MM-DD')} ${nowPoint.format('HH:mm:ss')}`
    let merged = parseDateValue(text, { ...options.value, valueFormat: 'YYYY-MM-DD HH:mm:ss' })
    if (!merged) {
      return undefined
    }
    const format = dateValueFormat(options.value)
    const difference = merged.utcOffset() - existingPoint.utcOffset()
    if (difference !== 0 && (format === 'Date' || format === 'timestamp')) {
      const preferred = parseDateValue(merged.valueOf() + difference * 60000, options.value)
      if (preferred?.format('YYYY-MM-DD HH:mm:ss') === text) {
        merged = preferred
      }
    }
    next[activeIndex.value] = outputDateValue(merged.toDate(), options.value)
  } else {
    next[activeIndex.value] = now
  }
  return next
}
const nowDisabled = computed(() => {
  if (!showNow.value || blocked.value) {
    return true
  }
  if (!isRange.value) {
    return !selection.valid(nowCandidate())
  }
  const locked = options.value.disabled
  if (Array.isArray(locked) && locked[activeIndex.value]) {
    return true
  }
  return !selection.editable(nowCandidate())
})
function selectNow() {
  if (!showNow.value || nowDisabled.value) {
    return false
  }
  quick.open.value = false
  quick.pending.value = true
  const candidate = nowCandidate()
  const index = activeIndex.value
  const selected = select(candidate)
  if (selected) {
    const current = Array.isArray(candidate) ? candidate[index] : candidate
    const date = parseDateValue(current, options.value)!
    const unit = ['year', 'month', 'quarter'].includes(options.value.type ?? '') ? 'year' : 'month'
    const viewport = isRange.value
      ? [
          outputDateValue(date.startOf(unit).toDate(), options.value),
          outputDateValue(date.startOf(unit).add(1, unit).toDate(), options.value),
        ]
      : current
    // End the shortcut preview first, then reveal Now through the normal viewport owner.
    nextTick(() => {
      if (quick.pending.value) {
        tools.navigate(viewport)
      }
    })
  }
  return selected
}
function confirm() {
  const committed = selection.commit()
  if (committed) {
    quick.pending.value = false
  }
  return committed
}
function reversed(value: Date | string | number | (Date | string | number | null | undefined)[] | null | undefined) {
  if (!isRange.value || !Array.isArray(value) || value.length !== 2) {
    return false
  }
  const start = parseDateValue(value[0], options.value)
  const end = parseDateValue(value[1], options.value)
  return Boolean(start && end && start.valueOf() > end.valueOf())
}
const orderError = computed(() =>
  reversed(selection.draft.value) ? orderErrorText(Boolean(options.value.showTime)) : '',
)
watch(
  orderError,
  (text) => {
    if (text) {
      notifyOrderMessage(text)
    } else {
      closeOrderMessage()
    }
  },
  { immediate: true },
)
onDeactivated(closeOrderMessage)

const headerControls = () =>
  showModeSwitch.value
    ? h(DatePanelModeSwitch, {
        showQuick: quick.enabled.value,
        quickOpen: quick.open.value,
        quickDisabled: blocked.value,
        endpointMode: isEndpointMode.value,
        activeEndpoint: activeIndex.value === 1 ? 1 : 0,
        locked: endpointLocks.value,
        onSelectQuick: quick.openQuick,
        onSelectCustom: quick.closeQuick,
        onSelectEndpoint: selectEndpoint,
      })
    : undefined
if (hostHeader) {
  hostHeader.value = headerControls
}

const inlineWheelNow = computed(() => rendersRangeContent.value && Boolean(options.value.showTime) && !slots.actions)
const footerShowNow = computed(() => showNow.value && !inlineWheelNow.value)
provideRangeWheelNow({
  show: computed(() => inlineWheelNow.value && showNow.value),
  disabled: nowDisabled,
  select: () => {
    selectNow()
  },
})

// Render the same action component in the host footer instead of a second panel footer.
const auxiliary = () =>
  h(
    DatePanelActions,
    {
      showNow: footerShowNow.value,
      showConfirm: false,
      nowDisabled: nowDisabled.value,
      canConfirm: selection.canConfirm.value,
      onSelectNow: selectNow,
    },
    slots.actions ? { default: slots.actions } : undefined,
  )
if (hostActions) {
  hostActions.value = auxiliary
}
onBeforeUnmount(() => {
  closeOrderMessage()
  if (hostHeader?.value === headerControls) {
    hostHeader.value = undefined
  }
  if (hostActions?.value === auxiliary) {
    hostActions.value = undefined
  }
})
</script>
