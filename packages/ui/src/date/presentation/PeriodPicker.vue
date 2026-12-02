<template>
  <div :class="[n(), n('--' + period), quarterRange && n('--range')]">
    <div v-if="range && !shared" :class="n('endpoints')">
      <MpButton
        v-for="(label, index) in labels"
        :key="index"
        variant="text"
        :disabled="locks[index]"
        :aria-label="[label, formatDateValue(values[index], options)].filter(Boolean).join(' ')"
        :aria-pressed="active === index"
        @click="switchEndpoint(index)"
      >
        <template v-if="period === 'quarter'">
          <span>{{ formatDateValue(values[index], options) || label }}</span>
        </template>
        <template v-else>{{ label }} · {{ formatDateValue(values[index], options) || '—' }}</template>
      </MpButton>
    </div>
    <div :class="n('nav')">
      <MpButton variant="text" :aria-label="String(translate('datePickerPreviousPeriod'))" @click="navigate(-1)"
        >‹</MpButton
      >
      <strong>{{ anchor?.format(period === 'week' ? 'YYYY-MM' : 'YYYY') }}</strong>
      <MpButton variant="text" :aria-label="String(translate('datePickerNextPeriod'))" @click="navigate(1)">›</MpButton>
    </div>
    <div :class="n('choices')">
      <MpButton
        v-for="choice in choices"
        :key="choice.key"
        variant="text"
        :aria-label="choice.label"
        :aria-pressed="chosen(choice.key)"
        :data-range-start="quarterBounds?.[0] === choice.key || undefined"
        :data-range-end="quarterBounds?.[1] === choice.key || undefined"
        :data-in-range="(quarterBounds && choice.key > quarterBounds[0] && choice.key < quarterBounds[1]) || undefined"
        :disabled="blocked || isDateDisabled(choice.value, options, side)"
        @click="choose(choice.key, choice.value)"
      >
        <span :class="n('choice-label')">{{ period === 'quarter' ? choice.quarter : choice.label }}</span>
      </MpButton>
    </div>
    <TemporalCurrent
      v-if="quarterRange"
      prefix="date-range-picker"
      :label="labels[active]"
      :date="formatDateValue(values[active], options) || '—'"
    />
  </div>
</template>
<script setup lang="ts">
import MpButton from '../../button/base'
import { computed, watch } from 'vue'
import TemporalCurrent from '../../_components/picker-field/TemporalCurrent.vue'
import { useRangeFieldIndex } from '../../_components/picker-field/range-field-context'
import { injectLocaleProvider } from '../../locale-provider/provide'
import { dateText } from '../../locale/date-text'
import { createNamespace } from '../../utils/components'
import { isDateDisabled } from '../date-rules'
import { formatDateValue, outputDateValue, parseDateValue, type DateValue } from '../date-value'
import type { DatePanelContentProps } from '../panel-state'

const props = defineProps<Omit<DatePanelContentProps, 'canConfirm'> & { period: 'week' | 'quarter' }>()
const emit = defineEmits<{
  select: [DatePanelContentProps['value'], part?: 'date']
  navigate: [DateValue | DateValue[]]
}>()
const { n } = createNamespace('date-period-picker')
const { t } = injectLocaleProvider()
const translate = t ?? dateText
const labels = computed(() => [
  (props.period === 'quarter' && translate('quarterRangeStart')) || translate('dateRangeStart'),
  (props.period === 'quarter' && translate('quarterRangeEnd')) || translate('dateRangeEnd'),
])
const locks = computed(() => (Array.isArray(props.options.disabled) ? props.options.disabled : []))
const active = useRangeFieldIndex(() => locks.value)
const side = computed(() => (props.range && active.value === 1 ? 'end' : 'start'))
const blocked = computed(() => props.options.readonly || props.options.disabled === true || locks.value[active.value])
const values = computed(() => (Array.isArray(props.value) ? props.value : [props.value]))
const quarterRange = computed(() => props.range && props.period === 'quarter')
const shared = computed(() => props.options.rangeGrouping !== 'endpoint')
watch(
  () => [shared.value, values.value[0], values.value[1]],
  () => {
    if (shared.value && values.value[0] != null && values.value[1] == null && !locks.value[1]) {
      active.value = 1
    }
  },
  { immediate: true },
)
const anchor = computed(() => {
  const viewport = Array.isArray(props.pickerValue) ? props.pickerValue[0] : props.pickerValue
  return (
    parseDateValue(viewport, props.options) ??
    parseDateValue(values.value[active.value] ?? values.value[0], props.options) ??
    parseDateValue(new Date(), props.options)
  )
})
const pageUnit = computed(() => (props.period === 'week' ? 'month' : 'year'))
const choices = computed(() => {
  const page = anchor.value?.startOf(pageUnit.value)
  if (!page) {
    return []
  }
  const choices = []
  for (
    let date = page.startOf(props.period);
    !date.isAfter(page.endOf(pageUnit.value));
    date = props.period === 'week' ? date.add(1, 'week') : date.add(3, 'month')
  ) {
    const key = date.format('YYYY-MM-DD')
    // Re-resolve civil midnight after crossing a time-zone offset transition.
    const point = parseDateValue(key, { ...props.options, valueFormat: 'YYYY-MM-DD' })
    if (!point) {
      continue
    }
    const value = outputDateValue(point.toDate(), props.options)
    choices.push({
      key,
      value,
      quarter: `Q${Math.floor(date.month() / 3) + 1}`,
      label: formatDateValue(value, props.options),
    })
  }
  return choices
})
function keyOf(value: DateValue | null | undefined) {
  return parseDateValue(value, props.options)?.startOf(props.period).format('YYYY-MM-DD')
}
const quarterBounds = computed(() => {
  if (!quarterRange.value || !shared.value) {
    return undefined
  }
  const [start, end] = values.value.map(keyOf)
  if (start && end) {
    return start <= end ? [start, end] : [end, start]
  }
  return undefined
})
function chosen(key: string) {
  if (quarterRange.value && !shared.value) {
    return keyOf(values.value[active.value]) === key
  }
  return values.value.some((value) => keyOf(value) === key)
}
function choose(key: string, value: DateValue) {
  if (props.range) {
    const next = [...values.value]
    next[active.value] = value
    if (shared.value && active.value === 0 && !locks.value[1]) {
      next[1] = undefined
    }
    emit('select', next, shared.value ? 'date' : undefined)
    if (shared.value && next[1] != null && !locks.value[0]) {
      active.value = 0
    } else if (props.options.rangeGrouping !== 'endpoint' && next[1] == null && !locks.value[1]) {
      active.value = 1
    }
  } else if (props.options.multiple) {
    const others = values.value.filter((part) => part != null && keyOf(part) !== key)
    emit('select', chosen(key) ? others : [...others, value])
  } else {
    emit('select', value)
  }
}
function switchEndpoint(index: number) {
  active.value = index
  const date = parseDateValue(values.value[index], props.options)
  if (date && !date.isSame(anchor.value, pageUnit.value)) {
    navigateTo(date.startOf(pageUnit.value))
  }
}
function navigate(direction: number) {
  const page = anchor.value?.startOf(pageUnit.value).add(direction, pageUnit.value)
  if (page) {
    navigateTo(page)
  }
}
function navigateTo(page: NonNullable<ReturnType<typeof parseDateValue>>) {
  const first = outputDateValue(page.toDate(), props.options)
  emit('navigate', props.range ? [first, outputDateValue(page.add(1, pageUnit.value).toDate(), props.options)] : first)
}
</script>
