<template>
  <section
    class="mp-calendar-grid mp-calendar-viewport"
    data-mode="page"
    :data-level="viewType"
    :style="rootStyle"
    @touchstart="onTouchStart"
    @touchcancel="onTouchCancel"
    @touchend="onTouchEnd"
  >
    <nav class="mp-calendar-grid__header mp-date-picker-header" aria-label="Calendar navigation">
      <template v-for="delta in layout.moves" :key="delta">
        <span
          v-if="delta === 0"
          :ref="setTitleWrapperRef"
          class="mp-calendar-grid__title mp-date-picker-header__value"
          aria-live="polite"
          @keydown="onHeaderKeydown"
        >
          <button
            :ref="setHeaderButtonRef"
            type="button"
            :class="['mp-calendar-grid__header-label', headerPickerOpen && 'mp-calendar-grid__header-label--open']"
            :disabled="readonly"
            :aria-expanded="headerPickerOpen"
            aria-haspopup="dialog"
            @click="toggleHeaderPicker"
          >
            {{ baseMonth.format('YYYY-MM') }}
          </button>
          <div
            v-if="headerPickerOpen && !readonly"
            class="mp-calendar-grid__header-popover"
            role="dialog"
            :aria-label="baseMonth.format('YYYY-MM')"
            @keydown="onPopoverColumnsKeydown"
          >
            <div class="mp-date-picker__column-labels">
              <span class="mp-date-picker__column-label">{{ translate('datePickerColumnYear') }}</span>
              <span class="mp-date-picker__column-label">{{ translate('datePickerColumnMonth') }}</span>
            </div>
            <MpPicker
              class="mp-calendar-grid__header-picker"
              :toolbar="false"
              :option-count="5"
              :option-height="36"
              :disabled="readonly"
              :columns="headerPickerColumns"
              :model-value="headerPickerValue"
              @change="onHeaderPickerChange"
            />
          </div>
        </span>
        <button
          v-else
          type="button"
          class="mp-calendar-grid__nav-btn mp-date-picker-header__arrow"
          :aria-label="moveLabel(delta)"
          :disabled="isMoveBlocked(delta)"
          @click="shift(delta)"
        >
          <span v-if="delta <= -12" aria-hidden="true">«</span>
          <IconChevronLeft v-else-if="delta < 0" aria-hidden="true" />
          <span v-else-if="delta >= 12" aria-hidden="true">»</span>
          <IconChevronRight v-else aria-hidden="true" />
        </button>
      </template>
    </nav>

    <div
      :class="['mp-calendar-grid__weekdays', layout.name === 'week' && 'mp-calendar-grid__weekdays--week']"
      aria-hidden="true"
    >
      <span v-if="layout.name === 'week'" class="mp-calendar-grid__weekday mp-calendar-grid__weekday--num">#</span>
      <span v-for="offset in 7" :key="offset" class="mp-calendar-grid__weekday">
        {{ weekdayLabel((weekStartsOn + offset - 1) % 7) }}
      </span>
    </div>

    <div
      :class="['mp-calendar-grid__body', `mp-calendar-grid__body--${layout.name}`]"
      @pointerleave="previewKey = undefined"
      @keydown="onKeydown"
    >
      <div
        v-for="row in layout.rows"
        :key="row"
        :class="['mp-calendar-grid__row', layout.name === 'week' && 'mp-calendar-grid__row--week']"
        v-bind="layout.name === 'week' ? weekRowAttrs(row - 1) : {}"
      >
        <span v-if="layout.name === 'week'" class="mp-calendar-grid__week-num" aria-hidden="true">
          {{ weekNumber(row - 1) }}
        </span>
        <button
          v-for="col in layout.columns"
          :key="cellKey((row - 1) * layout.columns + (col - 1))"
          type="button"
          data-temporal-cell=""
          v-bind="cellAttrs((row - 1) * layout.columns + (col - 1))"
          @pointerenter="onCellPointerEnter((row - 1) * layout.columns + (col - 1), $event)"
          @click="onCellClick((row - 1) * layout.columns + (col - 1))"
        >
          <span class="mp-calendar-grid__cell-value">{{ cellText((row - 1) * layout.columns + (col - 1)) }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch, type CSSProperties } from 'vue'
import { IconChevronLeft, IconChevronRight } from '@maple-design/icons-vue'
import dayjs, { type Dayjs } from 'dayjs'
import utc from 'dayjs/plugin/utc.js'
import weekOfYear from 'dayjs/plugin/weekOfYear.js'
import { navigateTemporalColumns, navigateTemporalGrid } from '../../_utils/temporal-keyboard'
import { injectLocaleProvider } from '../../locale-provider/provide'
import { dateText as t } from '../../locale/date-text'
import MpPicker from '../../picker/base'
import { createNamespace } from '../../utils/components'
import { calendarGridLayout, calendarPeriodStart } from '../calendar-grid-layout'
import type { DateFormatMode } from '../date-format'
import { dateMonthLabel } from '../date-labels'
import { alignDatePartsToColumns, buildDateOrDateTimeColumns } from '../datetime'
import type { Month, Week } from '../presentation-props'

defineOptions({ name: createNamespace('calendar-grid').name })
dayjs.extend(utc)
dayjs.extend(weekOfYear)

const props = withDefaults(
  defineProps<{
    type?: DateFormatMode
    locale?: string
    modelValue?: string | string[]
    pickerValue?: string | string[]
    min?: string
    max?: string
    dayStartOfWeek?: number
    abbreviation?: boolean
    readonly?: boolean
    multiple?: boolean
    range?: boolean
    rangeEndpoint?: 0 | 1
    highlightRange?: boolean
    showCurrent?: boolean
    today?: string
    color?: string
    touchable?: boolean
    disabledDate?: (text: string) => boolean
  }>(),
  {
    type: 'date',
    abbreviation: true,
    dayStartOfWeek: 0,
    showCurrent: true,
    touchable: true,
  },
)

const emit = defineEmits<{
  (event: 'select', value: string | string[]): void
  (event: 'navigate', value: string | string[]): void
}>()

const { t: provided } = injectLocaleProvider()
const translate = (key: string) => (provided ?? t)(key as any)

const civil = (value?: string) => {
  if (!value) {
    return dayjs.utc(NaN)
  }
  const slice = value.length === 4 ? `${value}-01-01` : value.length === 7 ? `${value}-01` : value.slice(0, 10)
  return dayjs.utc(slice).locale(props.locale || 'en')
}

const weekStartsOn = computed(() => Math.max(0, (props.dayStartOfWeek ?? 0) % 7))
const titleWrapperRef = ref<HTMLElement>()
const headerButtonRef = ref<HTMLButtonElement>()
const headerPickerOpen = ref(false)

function setTitleWrapperRef(el: unknown) {
  titleWrapperRef.value = el instanceof HTMLElement ? el : undefined
}

function setHeaderButtonRef(el: unknown) {
  headerButtonRef.value = el instanceof HTMLButtonElement ? el : undefined
}

function handleOutsidePointerDown(event: PointerEvent | MouseEvent) {
  if (!headerPickerOpen.value) {
    return
  }
  const wrapper = titleWrapperRef.value
  if (!wrapper) {
    return
  }
  const path = typeof event.composedPath === 'function' ? event.composedPath() : undefined
  const inside = path ? path.includes(wrapper) : wrapper.contains(event.target as Node)
  if (!inside) {
    headerPickerOpen.value = false
  }
}

watch(headerPickerOpen, (open) => {
  if (typeof document === 'undefined') {
    return
  }
  const doc = titleWrapperRef.value?.ownerDocument ?? document
  if (open) {
    doc.addEventListener('mousedown', handleOutsidePointerDown, true)
  } else {
    doc.removeEventListener('mousedown', handleOutsidePointerDown, true)
  }
})

watch(
  () => [props.readonly, props.type] as const,
  ([isReadonly]) => {
    if (isReadonly) {
      headerPickerOpen.value = false
    }
  },
)

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    const doc = titleWrapperRef.value?.ownerDocument ?? document
    doc.removeEventListener('mousedown', handleOutsidePointerDown, true)
  }
})

const anchor = computed(() => {
  const raw = Array.isArray(props.pickerValue) ? props.pickerValue[0] : props.pickerValue
  const parsed = civil(raw)
  if (parsed.isValid()) {
    return parsed
  }
  const fallback = Array.isArray(props.modelValue) ? props.modelValue[0] : props.modelValue
  const modelParsed = civil(fallback)
  if (modelParsed.isValid()) {
    return modelParsed
  }
  const todayParsed = civil(props.today)
  return todayParsed.isValid() ? todayParsed : dayjs.utc().startOf('day')
})

const baseMonth = computed(() => anchor.value.startOf('month'))
const viewType = computed<'date' | 'week'>(() => (props.type === 'week' ? 'week' : 'date'))
const layout = computed(() => calendarGridLayout(baseMonth.value, viewType.value, weekStartsOn.value))

const minBound = computed(() => (props.min && civil(props.min).isValid() ? civil(props.min) : undefined))
const maxBound = computed(() => (props.max && civil(props.max).isValid() ? civil(props.max) : undefined))
const todayPoint = computed(() => {
  const parsed = civil(props.today)
  return parsed.isValid() ? parsed : dayjs.utc().startOf('day')
})

const rootStyle = computed<CSSProperties>(() => ({
  touchAction: props.touchable === false ? undefined : 'pan-y pinch-zoom',
  ...(props.color ? { '--mp-date-calendar-selected-background-color': props.color } : {}),
}))

function monthOptionLabel(monthValue: string): string {
  const dict = translate('datePickerMonthDict') as Record<Month, { abbr: string; name: string }> | undefined
  const item = dict?.[monthValue as Month]
  if (!item) {
    return monthValue
  }
  return dateMonthLabel(props.abbreviation, item.abbr, item.name)
}

const headerPickerColumns = computed(() =>
  buildDateOrDateTimeColumns({
    type: 'month',
    showTime: false,
    min: props.min,
    max: props.max,
    monthLabel: monthOptionLabel,
    current: baseMonth.value.format('YYYY-MM'),
  }),
)

const headerPickerValue = computed(() => [baseMonth.value.format('YYYY'), baseMonth.value.format('MM')])

function toggleHeaderPicker() {
  if (props.readonly) {
    return
  }
  headerPickerOpen.value = !headerPickerOpen.value
}

function onHeaderPickerChange(values: (string | number)[]) {
  if (props.readonly) {
    return
  }
  const aligned = alignDatePartsToColumns(values, 'month', {
    min: props.min,
    max: props.max,
    monthLabel: monthOptionLabel,
  })
  const nextMonth = dayjs.utc(`${aligned[0]}-${aligned[1]}-01`)
  if (nextMonth.isValid() && !nextMonth.isSame(baseMonth.value, 'month')) {
    emitNavigate(nextMonth)
  }
}

function onHeaderKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && headerPickerOpen.value) {
    event.preventDefault()
    event.stopPropagation()
    headerPickerOpen.value = false
    headerButtonRef.value?.focus({ preventScroll: true })
  }
}

function onPopoverColumnsKeydown(event: KeyboardEvent) {
  navigateTemporalColumns(event, '.mp-picker__column[role=listbox]')
}

function serializeForType(day: Dayjs, targetType: DateFormatMode = viewType.value): string {
  if (targetType === 'week') {
    return calendarPeriodStart(day, 'week', weekStartsOn.value).format('YYYY-MM-DD')
  }
  return day.format('YYYY-MM-DD')
}

function periodKeyOf(day: Dayjs, mode: DateFormatMode = viewType.value): string {
  return calendarPeriodStart(day, mode, weekStartsOn.value).format('YYYY-MM-DD')
}

const selectedList = computed(() => {
  const raw = Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]
  return raw.filter((item): item is string => Boolean(item))
})

const activeSelectedList = computed(() => {
  if (props.range && props.rangeEndpoint !== undefined && !props.highlightRange && Array.isArray(props.modelValue)) {
    const raw = props.modelValue[props.rangeEndpoint]
    return raw ? [raw] : []
  }
  return selectedList.value
})

const selectedKeys = computed(() =>
  activeSelectedList.value
    .map((item) => civil(item))
    .filter((d) => d.isValid())
    .map((d) => periodKeyOf(d, viewType.value)),
)

const showsRangeBand = computed(() =>
  Boolean(props.range && (props.rangeEndpoint === undefined || props.highlightRange)),
)

const previewKey = ref<string>()
const rangePending = computed(() => showsRangeBand.value && selectedKeys.value.length === 1 && !props.readonly)

const rangeBounds = computed(() => {
  if (!showsRangeBand.value || !selectedKeys.value.length) {
    return []
  }
  if (rangePending.value && previewKey.value) {
    return [selectedKeys.value[0], previewKey.value].sort()
  }
  return [...selectedKeys.value].sort()
})

function weekdayLabel(dayIndex: number): string {
  const dict = translate('datePickerWeekDict') as Record<Week, { abbr: string; name: string }> | undefined
  return dict?.[String(dayIndex) as Week]?.abbr ?? ''
}

function weekNumber(rowIndex: number): number {
  return layout.value
    .cell(rowIndex * layout.value.columns)
    .locale(props.locale || 'en')
    .week()
}

function cellKey(index: number): string {
  return layout.value.cell(index).format('YYYY-MM-DD')
}

function cellText(index: number): number {
  return layout.value.cell(index).date()
}

function isCellOutOfBounds(day: Dayjs, mode: DateFormatMode): boolean {
  const start = mode === 'week' ? calendarPeriodStart(day, 'week', weekStartsOn.value) : day.startOf('day')
  const end = mode === 'week' ? start.add(6, 'day') : day.endOf('day')
  if (minBound.value && end.isBefore(minBound.value, 'day')) {
    return true
  }
  if (maxBound.value && start.isAfter(maxBound.value, 'day')) {
    return true
  }
  return false
}

function isCellDisabled(index: number): boolean {
  if (props.readonly) {
    return true
  }
  const day = layout.value.cell(index)
  if (isCellOutOfBounds(day, layout.value.name)) {
    return true
  }
  const candidate = serializeForType(day, viewType.value)
  return Boolean(props.disabledDate?.(candidate))
}

function cellAttrs(index: number) {
  const day = layout.value.cell(index)
  const mode = layout.value.name
  const inView = layout.value.inView(index)
  const key = periodKeyOf(day, mode)
  const disabled = isCellDisabled(index)
  const chosen = selectedKeys.value.includes(key)
  const [start, end] = rangeBounds.value
  const inRange = Boolean(showsRangeBand.value && mode !== 'week' && start && end && key > start && key < end)
  const isStart = Boolean(showsRangeBand.value && mode !== 'week' && start && end && start !== end && key === start)
  const isEnd = Boolean(showsRangeBand.value && mode !== 'week' && start && end && start !== end && key === end)
  const isToday = props.showCurrent !== false && day.format('YYYY-MM-DD') === todayPoint.value.format('YYYY-MM-DD')

  return {
    class: ['mp-calendar-grid__cell', inView ? 'mp-calendar-grid__cell--in-view' : 'mp-calendar-grid__cell--out-view'],
    'aria-label': day.format('YYYY-MM-DD'),
    'aria-pressed': chosen,
    'aria-current': isToday ? ('date' as const) : undefined,
    'data-in-range': inRange || undefined,
    'data-range-start': isStart || undefined,
    'data-range-end': isEnd || undefined,
    'data-range-preview': (rangePending.value && previewKey.value && (inRange || isStart || isEnd)) || undefined,
    disabled,
  }
}

function weekRowAttrs(rowIndex: number) {
  const firstDay = layout.value.cell(rowIndex * layout.value.columns)
  const key = periodKeyOf(firstDay, 'week')
  const chosen = selectedKeys.value.includes(key)
  const [start, end] = rangeBounds.value
  const inRange = Boolean(showsRangeBand.value && start && end && key > start && key < end)
  const isStart = Boolean(showsRangeBand.value && start && end && start !== end && key === start)
  const isEnd = Boolean(showsRangeBand.value && start && end && start !== end && key === end)
  return {
    'data-week-selected': chosen || undefined,
    'data-in-range': inRange || undefined,
    'data-range-start': isStart || undefined,
    'data-range-end': isEnd || undefined,
  }
}

function onCellPointerEnter(index: number, event: PointerEvent) {
  if (!rangePending.value || event.pointerType !== 'mouse' || isCellDisabled(index)) {
    return
  }
  previewKey.value = periodKeyOf(layout.value.cell(index), viewType.value)
}

function emitNavigate(target: Dayjs) {
  const formatted = target.format('YYYY-MM-DD')
  if (props.range) {
    emit('navigate', [formatted, target.add(1, 'month').format('YYYY-MM-DD')])
  } else {
    emit('navigate', formatted)
  }
}

function moveLabel(delta: number): string {
  const dir = delta < 0 ? 'Previous' : 'Next'
  const unit = Math.abs(delta) === 1 ? 'Month' : 'Year'
  return String(translate(`datePicker${dir}${unit}`))
}

function isMoveBlocked(delta: number): boolean {
  if (props.readonly) {
    return true
  }
  const pageStart = baseMonth.value.add(delta, 'month').startOf('month')
  const pageEnd = pageStart.add(1, 'month').subtract(1, 'day')
  if (minBound.value && pageEnd.isBefore(minBound.value, 'day')) {
    return true
  }
  if (maxBound.value && pageStart.isAfter(maxBound.value, 'day')) {
    return true
  }
  return false
}

function shift(delta: number) {
  if (isMoveBlocked(delta)) {
    return
  }
  previewKey.value = undefined
  emitNavigate(baseMonth.value.add(delta, 'month'))
}

function onCellClick(index: number) {
  if (isCellDisabled(index)) {
    return
  }
  headerPickerOpen.value = false
  previewKey.value = undefined
  const day = layout.value.cell(index)
  const serialized = serializeForType(day, viewType.value)
  const inView = layout.value.inView(index)
  if (!inView && !props.range) {
    emitNavigate(day.startOf('month'))
  }

  if (props.range && props.rangeEndpoint !== undefined) {
    emit('select', serialized)
    return
  }
  if (props.range) {
    if (selectedList.value.length === 1) {
      emit('select', [selectedList.value[0], serialized].sort())
    } else {
      emit('select', [serialized])
    }
    return
  }
  if (props.multiple) {
    const key = periodKeyOf(day, viewType.value)
    const exists = selectedKeys.value.includes(key)
    const next = exists
      ? selectedList.value.filter((item) => periodKeyOf(civil(item), viewType.value) !== key)
      : [...selectedList.value, serialized]
    emit('select', next)
    return
  }
  emit('select', serialized)
}

function onKeydown(event: KeyboardEvent) {
  navigateTemporalGrid(event, 'button[data-temporal-cell]', layout.value.columns)
}

let touchOrigin: { x: number; y: number } | null = null
function onTouchStart(event: TouchEvent) {
  if (headerPickerOpen.value) {
    touchOrigin = null
    return
  }
  const first = event.touches[0]
  touchOrigin =
    props.touchable !== false && event.touches.length === 1 && first ? { x: first.clientX, y: first.clientY } : null
}
function onTouchCancel() {
  touchOrigin = null
}
function onTouchEnd(event: TouchEvent) {
  const start = touchOrigin
  touchOrigin = null
  const end = event.changedTouches[0]
  if (!start || !end || event.touches.length || props.touchable === false || headerPickerOpen.value) {
    return
  }
  const dx = end.clientX - start.x
  const dy = end.clientY - start.y
  if (Math.abs(dx) <= 20 || Math.abs(dx) < Math.abs(dy)) {
    return
  }
  shift(dx > 0 ? -1 : 1)
}

defineExpose({
  resetDrilldown: () => {
    headerPickerOpen.value = false
  },
})
</script>
