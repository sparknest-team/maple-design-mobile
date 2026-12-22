<template>
  <section
    class="mp-calendar-viewport"
    :data-mode="mode"
    :data-type="type"
    :data-total-months="total"
    :data-rendered-months="months.length"
    :style="color ? { '--mp-date-calendar-selected-background-color': color } : undefined"
  >
    <template v-if="mode === 'line'">
      <nav class="mp-calendar-viewport__navigation" aria-label="Calendar navigation">
        <button
          type="button"
          :aria-label="translate('datePickerPreviousWeek')"
          :disabled="hasMin && weekEnd.subtract(7, 'day').isBefore(minBound, 'day')"
          @click="moveWeek(-1)"
        >
          <IconChevronLeft aria-hidden="true" />
        </button>
        <span class="mp-calendar-viewport__period" aria-live="polite">{{ weekCaption }}</span>
        <button
          type="button"
          :aria-label="translate('datePickerNextWeek')"
          :disabled="hasMax && weekStart.add(7, 'day').isAfter(maxBound, 'day')"
          @click="moveWeek(1)"
        >
          <IconChevronRight aria-hidden="true" />
        </button>
      </nav>
      <div class="mp-calendar-viewport__weekdays" aria-hidden="true">
        <span v-for="day in week" :key="day.day()" class="mp-calendar-viewport__weekday">{{ day.format('dd') }}</span>
      </div>
      <div class="mp-calendar-viewport__grid" @keydown="onGridKeydown">
        <button
          v-for="day in week"
          :key="day.format('YYYY-MM-DD')"
          type="button"
          data-temporal-cell
          v-bind="dayAttrs(day)"
          @click="choose(day)"
        >
          <span class="mp-calendar-viewport__day-value">{{ day.date() }}</span>
        </button>
      </div>
    </template>
    <template v-else>
      <div
        :class="[
          'mp-calendar-viewport__weekdays',
          'mp-calendar-viewport__weekdays--sticky',
          type === 'week' && 'mp-calendar-viewport__weekdays--week',
        ]"
        aria-hidden="true"
      >
        <span v-if="type === 'week'" class="mp-calendar-viewport__weekday mp-calendar-viewport__weekday--num">#</span>
        <span v-for="index in 7" :key="`head-${index}`" class="mp-calendar-viewport__weekday">{{
          weekdayLabel((weekStartsOn + index - 1) % 7)
        }}</span>
      </div>
      <div
        ref="scroller"
        class="mp-calendar-viewport__scroll"
        tabindex="0"
        @mousedown="onScrollerMouseDown"
        @wheel.passive="stopScrollbarDrag"
        @touchstart.passive="stopScrollbarDrag"
        @keydown="stopScrollbarDrag"
        @scroll="onScroll"
      >
        <div :style="{ height: `${topSpacerHeight}px` }" aria-hidden="true" />
        <section
          v-for="month in months"
          :key="month.date.format('YYYY-MM')"
          class="mp-calendar-viewport__month"
          :data-month="month.date.format('YYYY-MM')"
          :data-rows="month.rows"
        >
          <h4>{{ month.date.format('YYYY-MM') }}</h4>
          <div v-if="type === 'week'" class="mp-calendar-viewport__weeks" @keydown="onGridKeydown">
            <div
              v-for="(row, rowIndex) in month.weeks"
              :key="rowIndex"
              class="mp-calendar-viewport__week-row"
              v-bind="weekRowAttrs(row.start)"
            >
              <span class="mp-calendar-viewport__week-num" aria-hidden="true">{{ row.weekNumber }}</span>
              <button
                v-for="day in row.days"
                :key="day.format('YYYY-MM-DD')"
                type="button"
                data-temporal-cell
                v-bind="weekDayAttrs(day, month.date, row.start)"
                @click="chooseWeek(row.start)"
              >
                <span class="mp-calendar-viewport__day-value">{{ day.date() }}</span>
              </button>
            </div>
          </div>
          <div v-else class="mp-calendar-viewport__grid" @keydown="onGridKeydown">
            <template v-for="day in month.days" :key="day.format('YYYY-MM-DD')">
              <button
                v-if="day.month() === month.date.month()"
                type="button"
                data-temporal-cell
                v-bind="dayAttrs(day)"
                @click="choose(day)"
              >
                <span class="mp-calendar-viewport__day-value">{{ day.date() }}</span>
              </button>
              <span v-else aria-hidden="true" />
            </template>
          </div>
        </section>
        <div :style="{ height: `${bottomSpacerHeight}px` }" aria-hidden="true" />
      </div>
    </template>
  </section>
</template>
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { IconChevronLeft, IconChevronRight } from '@maple-design/icons-vue'
import dayjs, { type Dayjs } from 'dayjs'
import utc from 'dayjs/plugin/utc.js'
import weekOfYear from 'dayjs/plugin/weekOfYear.js'
import { injectLocaleProvider } from '../../locale-provider/provide'
import { dateText as t } from '../../locale/date-text'
import { navigateTemporalGrid } from '../../_utils/temporal-keyboard'
import { createNamespace } from '../../utils/components'
import {
  buildMonthHeightOffsets,
  calendarPeriodStart,
  findMonthOffsetIndex,
  getMonthRowCount,
} from '../calendar-grid-layout'
import type { CalendarViewportMode } from '../calendar-viewport-props'
import type { Week } from '../presentation-props'

defineOptions({ name: createNamespace('calendar-viewport').name })
dayjs.extend(utc)
dayjs.extend(weekOfYear)

const props = withDefaults(
  defineProps<{
    type?: 'date' | 'week'
    locale?: string
    mode: CalendarViewportMode
    useVirtualScroll?: boolean
    modelValue?: string | string[]
    pickerValue?: string | string[]
    min?: string
    max?: string
    dayStartOfWeek?: number
    readonly?: boolean
    multiple?: boolean
    rangeEndpoint?: 0 | 1
    highlightRange?: boolean
    range?: boolean
    showTime?: boolean
    showCurrent?: boolean
    today?: string
    color?: string
    disabledDate?: (text: string) => boolean
  }>(),
  {
    type: 'date',
    useVirtualScroll: true,
    showCurrent: true,
    highlightRange: undefined,
  },
)
const emit = defineEmits<{
  (event: 'select', value: string | string[]): void
  (event: 'navigate', value: string | string[]): void
}>()

// UTC civil arithmetic prevents host DST from skipping/duplicating calendar cells.
const civil = (value?: string) => dayjs.utc((value || '').slice(0, 10)).locale(props.locale || 'en')
const anchor = computed(() => {
  const value = Array.isArray(props.pickerValue) ? props.pickerValue[0] : props.pickerValue
  const date = civil(value)
  if (date.isValid()) {
    return date
  }
  const fallback = Array.isArray(props.modelValue) ? props.modelValue[0] : props.modelValue
  const selectedDate = civil(fallback)
  return selectedDate.isValid() ? selectedDate : dayjs.utc().startOf('day')
})
const initialAnchor = anchor.value.startOf('month')
const hasMin = computed(() => Boolean(props.min && civil(props.min).isValid()))
const hasMax = computed(() => Boolean(props.max && civil(props.max).isValid()))
const defaultSpan = computed(() => 12)
const pastOffset = ref(defaultSpan.value)
const futureOffset = ref(defaultSpan.value)

watch(defaultSpan, (span) => {
  if (pastOffset.value < span) {
    pastOffset.value = span
  }
  if (futureOffset.value < span) {
    futureOffset.value = span
  }
})

const minBound = computed(() =>
  hasMin.value ? civil(props.min) : initialAnchor.subtract(pastOffset.value, 'month').startOf('month'),
)
const maxBound = computed(() =>
  hasMax.value ? civil(props.max) : initialAnchor.add(futureOffset.value, 'month').endOf('month'),
)

// Ensure external anchor jumps outside the current unbounded window automatically expand it.
watch(
  anchor,
  (target) => {
    const month = target.startOf('month')
    if (!hasMin.value && month.isBefore(minBound.value, 'month')) {
      pastOffset.value = initialAnchor.diff(month, 'month') + 24
    }
    if (!hasMax.value && month.isAfter(maxBound.value, 'month')) {
      futureOffset.value = month.diff(initialAnchor, 'month') + 24
    }
  },
  { immediate: true },
)

function monthSerial(point: { year(): number; month(): number }): number {
  return point.year() * 12 + point.month()
}

const base = computed(() => minBound.value.startOf('month'))
const baseSerial = computed(() => monthSerial(base.value))
const total = computed(() => Math.max(0, maxBound.value.startOf('month').diff(base.value, 'month') + 1))
const weekStartsOn = computed(() => props.dayStartOfWeek ?? 0)
const weekStart = computed(() => anchor.value.subtract((anchor.value.day() - weekStartsOn.value + 7) % 7, 'day'))
const weekEnd = computed(() => weekStart.value.add(6, 'day'))
const { t: provided } = injectLocaleProvider()
const translate = (key: string) => (provided ?? t)(key as any)

function weekdayLabel(dayIndex: number): string {
  const dict = translate('datePickerWeekDict') as Record<Week, { abbr: string; name: string }> | undefined
  return dict?.[String(dayIndex) as Week]?.abbr ?? anchor.value.day(dayIndex).format('dd')
}

const weekCaption = computed(() => {
  const start = weekStart.value
  const end = weekEnd.value
  const endFormat = start.year() !== end.year() ? 'YYYY.MM.DD' : start.month() !== end.month() ? 'MM.DD' : 'DD'
  return `${start.format('YYYY.MM.DD')} – ${end.format(endFormat)}`
})
const week = computed(() => Array.from({ length: 7 }, (_, index) => weekStart.value.add(index, 'day')))
const scroller = ref<HTMLElement>()
const monthOverhead = ref(320)
const rowHeight = ref(0)
const viewportHeight = ref(296)
const offsets = computed(() =>
  buildMonthHeightOffsets(base.value, total.value, weekStartsOn.value, monthOverhead.value, rowHeight.value),
)
const averageMonthHeight = computed(() => Math.max(1, monthOverhead.value + 5 * rowHeight.value))
const anchorIndex = computed(() =>
  Math.max(0, Math.min(total.value - 1, anchor.value.startOf('month').diff(base.value, 'month'))),
)
const targetSerial = computed(() => baseSerial.value + anchorIndex.value)
const scrollIndex = ref(anchorIndex.value)
watch(
  targetSerial,
  () => {
    if (!expanding) {
      scrollIndex.value = anchorIndex.value
    }
  },
  { flush: 'sync' },
)
const activeWindowIndex = computed(() => Math.min(total.value - 1, Math.max(0, scrollIndex.value)))
const first = computed(() => (props.useVirtualScroll === false ? 0 : Math.max(0, activeWindowIndex.value - 1)))
const months = computed(() => {
  const count =
    props.useVirtualScroll === false ? total.value : Math.ceil(viewportHeight.value / averageMonthHeight.value) + 3
  return Array.from({ length: Math.min(count, Math.max(0, total.value - first.value)) }, (_, offset) => {
    const index = first.value + offset
    const date = base.value.add(index, 'month').locale(props.locale || 'en')
    const rows = getMonthRowCount(date, weekStartsOn.value)
    const start = date.subtract((date.day() - weekStartsOn.value + 7) % 7, 'day')
    const days = Array.from({ length: rows * 7 }, (_, day) => start.add(day, 'day'))
    const weeks = Array.from({ length: rows }, (_, row) => {
      const rowDays = days.slice(row * 7, row * 7 + 7)
      const rowStart = rowDays[0]!
      return {
        start: rowStart,
        days: rowDays,
        weekNumber: rowStart.locale(props.locale || 'en').week(),
      }
    })
    return { index, date, rows, days, weeks }
  })
})
const topSpacerHeight = computed(() => offsets.value[first.value] ?? 0)
const bottomSpacerHeight = computed(() => {
  const endIdx = Math.min(total.value, first.value + months.value.length)
  return Math.max(0, (offsets.value[total.value] ?? 0) - (offsets.value[endIdx] ?? 0))
})

const allSelected = computed(
  () => (Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]).filter(Boolean) as string[],
)
const activeSelected = computed(() => {
  if (
    props.range &&
    props.rangeEndpoint !== undefined &&
    props.highlightRange === false &&
    Array.isArray(props.modelValue)
  ) {
    const current = props.modelValue[props.rangeEndpoint]
    return current ? [current] : []
  }
  return allSelected.value
})
const showsRangeBand = computed(() => Boolean(props.range && props.highlightRange !== false))
const rangeBounds = computed(() => {
  if (!showsRangeBand.value) {
    return []
  }
  if (props.type === 'week') {
    return allSelected.value
      .map((date) => calendarPeriodStart(civil(date), 'week', weekStartsOn.value).format('YYYY-MM-DD'))
      .sort()
  }
  return allSelected.value.map((date) => date.slice(0, 10)).sort()
})
const selectedWeekKeys = computed(() =>
  activeSelected.value.map((date) => calendarPeriodStart(civil(date), 'week', weekStartsOn.value).format('YYYY-MM-DD')),
)
const todayText = computed(() => civil(props.today).format('YYYY-MM-DD'))

function isDateOutOfBounds(day: Dayjs): boolean {
  return (hasMin.value && day.isBefore(minBound.value, 'day')) || (hasMax.value && day.isAfter(maxBound.value, 'day'))
}

function isWeekDisabled(rowStart: Dayjs): boolean {
  const rowEnd = rowStart.add(6, 'day')
  if (props.readonly) {
    return true
  }
  if (
    (hasMin.value && rowEnd.isBefore(minBound.value, 'day')) ||
    (hasMax.value && rowStart.isAfter(maxBound.value, 'day'))
  ) {
    return true
  }
  const text = rowStart.format('YYYY-MM-DD')
  return Boolean(props.disabledDate?.(text))
}

function dayAttrs(day: Dayjs) {
  const text = day.format('YYYY-MM-DD')
  const chosen = activeSelected.value.some((value) => value.slice(0, 10) === text)
  const [start, end] = rangeBounds.value
  const between = Boolean(start && end && text > start && text < end)
  return {
    'aria-label': text,
    'aria-pressed': chosen,
    'aria-current': props.showCurrent !== false && text === todayText.value ? ('date' as const) : undefined,
    'data-in-range': between || undefined,
    'data-range-start': (start && end && start !== end && text === start) || undefined,
    'data-range-end': (start && end && start !== end && text === end) || undefined,
    disabled: props.readonly || isDateOutOfBounds(day) || props.disabledDate?.(text),
  }
}

function weekRowAttrs(rowStart: Dayjs) {
  const key = rowStart.format('YYYY-MM-DD')
  const chosen = selectedWeekKeys.value.includes(key)
  const [start, end] = rangeBounds.value
  const between = Boolean(start && end && key > start && key < end)
  return {
    'data-week-selected': chosen || undefined,
    'data-in-range': between || undefined,
    'data-range-start': (start && end && start !== end && key === start) || undefined,
    'data-range-end': (start && end && start !== end && key === end) || undefined,
  }
}

function weekDayAttrs(day: Dayjs, monthDate: Dayjs, rowStart: Dayjs) {
  const text = day.format('YYYY-MM-DD')
  const key = rowStart.format('YYYY-MM-DD')
  const chosen = selectedWeekKeys.value.includes(key)
  const disabled = isWeekDisabled(rowStart)
  return {
    'aria-label': text,
    'aria-pressed': chosen,
    'aria-current': props.showCurrent !== false && text === todayText.value ? ('date' as const) : undefined,
    'data-outside-month': day.month() !== monthDate.month() || undefined,
    disabled,
  }
}

function emitChoice(text: string, isWeek = false) {
  const previous = allSelected.value[0]
  const value = text + (!isWeek && props.showTime ? previous?.slice(10) || ' 00:00:00' : '')
  if (props.range && props.rangeEndpoint !== undefined) {
    emit('select', text)
  } else if (props.range) {
    emit('select', allSelected.value.length === 1 ? [allSelected.value[0], value].sort() : [value])
  } else if (props.multiple) {
    const exists = isWeek
      ? selectedWeekKeys.value.includes(text)
      : allSelected.value.some((part) => part.slice(0, 10) === text)
    emit(
      'select',
      exists
        ? allSelected.value.filter((part) =>
            isWeek
              ? calendarPeriodStart(civil(part), 'week', weekStartsOn.value).format('YYYY-MM-DD') !== text
              : part.slice(0, 10) !== text,
          )
        : [...allSelected.value, value],
    )
  } else {
    emit('select', value)
  }
}

function choose(day: Dayjs) {
  if (dayAttrs(day).disabled) {
    return
  }
  emitChoice(day.format('YYYY-MM-DD'), false)
}

function chooseWeek(rowStart: Dayjs) {
  if (isWeekDisabled(rowStart)) {
    return
  }
  emitChoice(rowStart.format('YYYY-MM-DD'), true)
}

function navigate(date: Dayjs) {
  const firstDay = date.format('YYYY-MM-DD')
  emit('navigate', props.range ? [firstDay, date.add(1, 'month').format('YYYY-MM-DD')] : firstDay)
}

function moveWeek(direction: number) {
  const next = anchor.value.add(direction * 7, 'day')
  const bounded =
    hasMin.value && next.isBefore(minBound.value)
      ? minBound.value
      : hasMax.value && next.isAfter(maxBound.value)
        ? maxBound.value
        : next
  navigate(bounded)
}

let observedSerial: number | null = null
let expanding = false
let scrollbarDragging = false
let cleanupDragListeners: (() => void) | undefined

function extendBoundsIfNeeded(currentIndex: number): number {
  if (expanding || scrollbarDragging || props.readonly || !scroller.value) {
    return 0
  }
  const step = props.useVirtualScroll === false ? 12 : 24
  if (!hasMin.value && currentIndex <= 2) {
    expanding = true
    pastOffset.value += step
    scrollIndex.value = currentIndex + step
    void nextTick(() => {
      if (scroller.value) {
        const addedHeight = offsets.value[step] ?? 0
        scroller.value.scrollTop += addedHeight
        scrollIndex.value = findMonthOffsetIndex(offsets.value, scroller.value.scrollTop)
      }
      expanding = false
      reconcileControlledScroll()
    })
    return step
  }
  if (!hasMax.value && currentIndex >= total.value - 3) {
    expanding = true
    futureOffset.value += step
    void nextTick(() => {
      expanding = false
      reconcileControlledScroll()
    })
  }
  return 0
}

function stopScrollbarDrag() {
  if (!scrollbarDragging) {
    return
  }
  scrollbarDragging = false
  cleanupDragListeners?.()
  cleanupDragListeners = undefined
  if (scroller.value && !expanding) {
    const rawIndex = findMonthOffsetIndex(offsets.value, scroller.value.scrollTop)
    extendBoundsIfNeeded(rawIndex)
  }
}

function onScrollerMouseDown(event: MouseEvent) {
  if (event.button !== 0 || event.target !== event.currentTarget) {
    return
  }
  cleanupDragListeners?.()
  scrollbarDragging = true
  const win = (event.currentTarget as HTMLElement).ownerDocument.defaultView ?? window
  const onEnd = () => stopScrollbarDrag()
  const onMove = (moveEvent: MouseEvent) => {
    if ((moveEvent.buttons & 1) === 0) {
      stopScrollbarDrag()
    }
  }
  win.addEventListener('mouseup', onEnd, true)
  win.addEventListener('pointerup', onEnd, true)
  win.addEventListener('pointercancel', onEnd, true)
  win.addEventListener('blur', onEnd)
  win.addEventListener('mousemove', onMove, true)
  cleanupDragListeners = () => {
    win.removeEventListener('mouseup', onEnd, true)
    win.removeEventListener('pointerup', onEnd, true)
    win.removeEventListener('pointercancel', onEnd, true)
    win.removeEventListener('blur', onEnd)
    win.removeEventListener('mousemove', onMove, true)
  }
}

function onScroll() {
  if (!scroller.value || expanding) {
    return
  }
  const currentBase = base.value
  const currentBaseSerial = baseSerial.value
  const currentMinBound = minBound.value
  const rawIndex = findMonthOffsetIndex(offsets.value, scroller.value.scrollTop)
  const nextSerial = currentBaseSerial + rawIndex
  const date = currentBase.add(rawIndex, 'month')

  const prepended = extendBoundsIfNeeded(rawIndex)
  if (!prepended) {
    scrollIndex.value = rawIndex
  }

  if (rawIndex >= 0 && nextSerial !== observedSerial) {
    observedSerial = nextSerial
    navigate(hasMin.value && date.isBefore(currentMinBound) ? currentMinBound : date)
    if (!expanding) {
      void nextTick(() => reconcileControlledScroll())
    }
  }
}

function reconcileControlledScroll(force = false) {
  if (!scroller.value || expanding) {
    return
  }
  const index = anchorIndex.value
  const expectedSerial = targetSerial.value
  if (force || observedSerial === null || observedSerial !== expectedSerial) {
    observedSerial = expectedSerial
    scroller.value.scrollTop = offsets.value[index] ?? 0
    scrollIndex.value = index
  }
}

function onGridKeydown(event: KeyboardEvent) {
  navigateTemporalGrid(event, 'button[data-temporal-cell]', 7)
}

let observer: ResizeObserver | undefined
async function measure() {
  await nextTick()
  const prevOverhead = monthOverhead.value
  const prevRowHeight = rowHeight.value
  const monthEl = scroller.value?.querySelector<HTMLElement>('.mp-calendar-viewport__month')
  if (monthEl?.offsetHeight) {
    const gridEl = monthEl.querySelector<HTMLElement>('.mp-calendar-viewport__grid, .mp-calendar-viewport__weeks')
    const rows = Number(monthEl.dataset.rows) || 5
    if (gridEl?.offsetHeight) {
      rowHeight.value = gridEl.offsetHeight / rows
      monthOverhead.value = Math.max(0, monthEl.offsetHeight - gridEl.offsetHeight)
    } else {
      rowHeight.value = 0
      monthOverhead.value = monthEl.offsetHeight
    }
  }
  viewportHeight.value = scroller.value?.clientHeight || 296
  const metricsChanged = prevOverhead !== monthOverhead.value || prevRowHeight !== rowHeight.value
  if (observedSerial === null) {
    reconcileControlledScroll(true)
  } else if (metricsChanged && scroller.value && !expanding && total.value > 0) {
    const currentIdx = Math.max(0, Math.min(total.value - 1, observedSerial - baseSerial.value))
    scroller.value.scrollTop = offsets.value[currentIdx] ?? 0
    scrollIndex.value = currentIdx
  } else {
    reconcileControlledScroll()
  }
}

onMounted(() => {
  observedSerial = null
  void measure()
  if (typeof ResizeObserver !== 'undefined' && scroller.value) {
    observer = new ResizeObserver(() => {
      void measure()
    })
    observer.observe(scroller.value)
  }
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cleanupDragListeners?.()
  cleanupDragListeners = undefined
})
watch(
  () => props.pickerValue,
  () => {
    void nextTick(() => reconcileControlledScroll())
  },
)
watch(
  () => [props.min, props.max, props.mode],
  () => {
    observedSerial = null
    void nextTick(() => reconcileControlledScroll(true))
  },
)
watch(scroller, (element) => {
  observer?.disconnect()
  if (element) {
    observedSerial = null
    observer?.observe(element)
    void measure()
  }
})
defineExpose({ scrollToSelection: () => reconcileControlledScroll(true) })
</script>
