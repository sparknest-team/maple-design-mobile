<template>
  <div
    :class="
      classes(n(), formatElevation(elevation, 2), [showTime, n('--with-time')], [isCalendarTime, n('--calendar-time')])
    "
    @keydown="onColumnsKeydown"
  >
    <div
      :class="
        classes(
          n('editor'),
          [showCalendarFloatingTime, n('editor--with-time')],
          [showCalendarFloatingTime && timeExpanded, n('editor--time-expanded')],
        )
      "
    >
      <div :class="n('editor-main')">
        <div v-if="showTitleHeader" :class="n('title')" :style="{ background: titleColor || color }">
          <div :class="n('title-select')">
            <div :class="n('title-hint')">{{ hint ?? (pt ? pt : t)('datePickerHint') }}</div>
            <div v-if="type !== 'year'" :class="classes(n('title-year'), n('title-year--active'))">
              <slot name="year" :year="summaryYear">
                {{ summaryYear }}
              </slot>
            </div>
          </div>
          <div :class="classes(n('title-date'), n('title-date--active'), [range, n('title-date--range')])">
            <div v-if="type === 'year'">
              <slot v-if="range" name="range" :choose="selectedValues">{{ summaryTitle }}</slot>
              <slot v-else-if="multiple" name="multiple" :choose="selectedValues">{{ summaryTitle }}</slot>
              <slot v-else name="year" :year="summaryYear">{{ summaryTitle }}</slot>
            </div>
            <div v-else-if="type === 'month'">
              <slot v-if="range" name="range" :choose="selectedValues">{{ summaryTitle }}</slot>
              <slot v-else-if="multiple" name="multiple" :choose="selectedValues">{{ summaryTitle }}</slot>
              <slot v-else name="month" :month="summaryMonth" :year="summaryYear">{{ summaryTitle }}</slot>
            </div>
            <div v-else>
              <slot v-if="range" name="range" :choose="selectedValues">{{ summaryTitle }}</slot>
              <slot v-else-if="multiple" name="multiple" :choose="selectedValues">{{ summaryTitle }}</slot>
              <slot v-else name="date" v-bind="slotProps">{{ summaryTitle }}</slot>
            </div>
          </div>
        </div>

        <template v-if="isPickerMode">
          <div v-if="showTime" class="mp-date-wheel__views mp-range-endpoint-switch">
            <button
              type="button"
              :aria-label="(pt ?? t)('datePickerHint')"
              :disabled="readonly"
              :aria-pressed="!pickerTimeView"
              @click="pickerTimeView = false"
            >
              {{ displayDateTimeParts.date }}
            </button>
            <button
              type="button"
              :aria-label="(pt ?? t)('timePickerHint')"
              :disabled="readonly"
              :aria-pressed="pickerTimeView"
              @click="pickerTimeView = true"
            >
              {{ displayDateTimeParts.time }}
            </button>
          </div>
          <div :class="n('column-labels')">
            <div v-for="label in pickerWheelColumnLabels" :key="label" :class="n('column-label')">
              {{ label }}
            </div>
          </div>
          <mp-picker
            v-bind="pickerBindingProps"
            :toolbar="false"
            :disabled="readonly"
            :columns="pickerWheelColumns"
            :model-value="pickerWheelValue"
            @change="handlePickerWheelChange"
          />
        </template>
        <template v-else-if="isPeriodMultipleMode">
          <div :class="n('column-labels')">
            <div v-for="label in dateColumnLabels" :key="label" :class="n('column-label')">
              {{ label }}
            </div>
          </div>
          <mp-picker
            v-bind="pickerBindingProps"
            :toolbar="false"
            :disabled="readonly"
            :selected-values="multipleSelectedOptionValues"
            :columns="multiplePickerColumns"
            :model-value="multiplePickerValue"
            @change="handleMultiplePickerChange"
          />
        </template>
        <template v-else-if="isPeriodRangeMode">
          <PairedTimeWheel
            hide-captions
            :column-labels="dateColumnLabels"
            :endpoint-labels="periodRangeLabels"
            :endpoint-values="periodRangeEndpointValues"
            :active-index="activeIndex === 1 ? 1 : 0"
            :disabled="readonly"
            :locked="disabledParts()"
            :picker-columns="periodPairedColumns"
            :picker-value="periodPairedValue"
            :picker-binding-props="pickerBindingProps"
            @activate="activeIndex = $event"
            @change="handlePeriodPairedChange"
          />
        </template>
        <template v-else>
          <div :class="classes(n('body'), n('body--viewport'))">
            <CalendarViewport
              v-if="usesViewport"
              :type="type === 'week' ? 'week' : 'date'"
              :locale="calendarLocale"
              :mode="calendarMode"
              :use-virtual-scroll="useVirtualScroll"
              :model-value="calendarModelValue"
              :picker-value="pickerValue"
              :min="min"
              :max="max"
              :readonly="readonly"
              :multiple="multiple"
              :range="range"
              :range-endpoint="rangeEndpoint"
              :highlight-range="highlightRange"
              :day-start-of-week="dayStartOfWeek"
              :today="currentDate"
              :show-current="showCurrent"
              :color="color"
              :disabled-date="disabledDate"
              @select="handleCalendarSelect"
              @navigate="handleCalendarNavigate"
            />
            <CalendarGrid
              v-else
              ref="gridEl"
              :type="type"
              :locale="calendarLocale"
              :model-value="calendarModelValue"
              :picker-value="pickerValue"
              :min="min"
              :max="max"
              :readonly="readonly"
              :multiple="multiple"
              :range="range"
              :range-endpoint="rangeEndpoint"
              :highlight-range="highlightRange"
              :day-start-of-week="dayStartOfWeek"
              :abbreviation="abbreviation"
              :today="currentDate"
              :show-current="showCurrent"
              :color="color"
              :touchable="touchable"
              :disabled-date="disabledDate"
              @select="handleCalendarSelect"
              @navigate="handleCalendarNavigate"
            />
          </div>
        </template>
      </div>

      <div
        v-if="showCalendarFloatingTime"
        :class="classes(n('floating-time'), [timeExpanded, n('floating-time--expanded')])"
      >
        <div class="mp-date-panel__time-header">
          <button
            type="button"
            class="mp-date-panel__time-toggle"
            :aria-expanded="timeExpanded"
            :aria-label="(pt ?? t)('timePickerHint')"
            @click="timeExpanded = !timeExpanded"
          >
            <svg viewBox="0 0 26 8" fill="none" aria-hidden="true">
              <path
                d="M2 6L13 2L24 6"
                stroke="currentColor"
                stroke-width="2.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
        <div :class="n('column-labels')">
          <span v-for="label in timeOnlyColumnLabels" :key="label" :class="n('column-label')">{{ label }}</span>
        </div>
        <mp-picker
          :class="n('time-wheel')"
          v-bind="pickerBindingProps"
          :toolbar="false"
          :title="(pt ?? t)('timePickerHint')"
          :option-count="floatingOptionCount"
          :disabled="readonly || timeOnlyColumns.every((column) => !column.length)"
          :columns="timeOnlyColumns"
          :model-value="timeOnlyPickerValue"
          @change="handleTimeOnlyPickerChange"
        />
      </div>
    </div>
    <div v-if="$slots.actions" :class="n('actions')">
      <slot name="actions" />
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch, type PropType } from 'vue'
import { isArray } from '@maple-design/shared-vue'
import dayjs from 'dayjs'
import { mergePickerFields, pickerFieldIndexes, timeFields } from '../../_components/picker-field/fields'
import { useRangeDisabledParts, useRangeFieldIndex } from '../../_components/picker-field/mobile-range-field-context'
import PairedTimeWheel from '../../_components/temporal-panel/PairedTimeWheel.vue'
import { navigateTemporalColumns } from '../../_utils/temporal-keyboard'
import { injectLocaleProvider } from '../../locale-provider/provide'
import { dateText as t } from '../../locale/date-text'
import MpPicker from '../../picker/base'
import { onReselectOption, type PickerColumnOption } from '../../picker/props'
import { createNamespace, formatElevation } from '../../utils/components'
import { padStart } from '../../utils/shared'
import type { CalendarViewportMode } from '../calendar-viewport-props'
import { useDateCurrent } from '../date-current'
import { dateMonthLabel } from '../date-labels'
import { dateWheelFieldIndexes, mergeDateWheelFields } from '../date-wheel-fields'
import {
  alignDatePartsToColumns,
  buildDateOrDateTimeColumns,
  buildTimeOnlyColumns,
  combineDateAndTime,
  defaultDate,
  defaultDateTime,
  joinDateParts,
  joinDateTimeParts,
  joinTimeParts,
  parseDateParts,
  parseDateTimeParts,
  parseTimeParts,
  splitDateTimeDisplay,
  type WheelDateType,
} from '../datetime'
import { props, WEEK_HEADER, type Month, type Week } from '../presentation-props'
import { dateWheelOptions } from '../wheel-options'
import CalendarGrid from './CalendarGrid.vue'
import CalendarViewport from './CalendarViewport.vue'

const { name, n, classes } = createNamespace('date-picker')

export default defineComponent({
  name,
  components: {
    MpPicker,
    PairedTimeWheel,
    CalendarViewport,
    CalendarGrid,
  },
  props: {
    ...props,
    calendarLocale: String,
    rangeEndpoint: Number as PropType<0 | 1>,
    emptySelection: Boolean,
    highlightRange: Boolean,
  },
  emits: ['change', 'update:modelValue', 'preview', 'range-candidate', 'endpoint-candidate', 'update:pickerValue'],
  setup(props, { emit, slots }) {
    const activeIndex = useRangeFieldIndex()
    const disabledParts = useRangeDisabledParts()
    const { t: pt } = injectLocaleProvider()
    const gridEl = ref<InstanceType<typeof CalendarGrid>>()
    const currentDate = computed(() => props.currentDate || dayjs().format('YYYY-MM-DD'))
    const showCurrent = useDateCurrent(() => props.showCurrent)

    const isPeriodType = computed(
      () => !props.showTime && (props.type === 'year' || props.type === 'month' || props.type === 'quarter'),
    )
    const isPeriodMultipleMode = computed(() => isPeriodType.value && Boolean(props.multiple) && !props.range)
    const isPeriodRangeMode = computed(() => isPeriodType.value && Boolean(props.range))
    const isPickerMode = computed(
      () =>
        !props.multiple &&
        !props.range &&
        (isPeriodType.value || (props.interactiveMode === 'picker' && props.type !== 'week')),
    )
    const usesWheelPresentation = computed(
      () => isPickerMode.value || isPeriodMultipleMode.value || isPeriodRangeMode.value,
    )
    const isCalendarTime = computed(() => Boolean(props.showTime && !usesWheelPresentation.value))
    const showCalendarFloatingTime = computed(() =>
      Boolean(props.showTime && !props.range && !props.multiple && !usesWheelPresentation.value),
    )
    const calendarMode = computed<CalendarViewportMode>(() =>
      props.interactiveMode === 'page' || props.interactiveMode === 'line' ? props.interactiveMode : 'scroll',
    )
    const usesViewport = computed(
      () => (props.type === 'date' || props.type === 'week') && calendarMode.value !== 'page',
    )

    const showTitleHeader = computed(
      () =>
        !isCalendarTime.value &&
        Boolean(
          props.multiple ||
          (props.range && !isPeriodRangeMode.value && props.rangeEndpoint === undefined && !props.highlightRange) ||
          slots.date ||
          slots.month ||
          slots.year ||
          slots.range ||
          slots.multiple,
        ),
    )

    const displayDateTime = computed(() => {
      if (typeof props.modelValue === 'string' && props.modelValue) {
        return props.modelValue
      }
      return defaultDateTime(true)
    })
    const displayDateTimeParts = computed(() => splitDateTimeDisplay(displayDateTime.value, true))

    // Legacy standalone `<MpDatePicker range />` tracks pending first click internally.
    const pendingRangeStart = ref<string>()
    watch(
      () => (isArray(props.modelValue) ? JSON.stringify(props.modelValue) : props.modelValue),
      () => {
        if (isArray(props.modelValue) && (props.modelValue.length === 0 || props.modelValue.length === 2)) {
          pendingRangeStart.value = undefined
        }
      },
    )

    const calendarModelValue = computed(() => {
      if (props.emptySelection) {
        return props.range || props.multiple ? [] : ''
      }
      if (props.range && pendingRangeStart.value) {
        return [pendingRangeStart.value]
      }
      if (props.showTime && !props.range && !props.multiple) {
        return typeof props.modelValue === 'string' && props.modelValue ? displayDateTimeParts.value.date : ''
      }
      return props.modelValue
    })

    const selectedValues = computed<string[]>(() => {
      const raw = calendarModelValue.value
      const list = Array.isArray(raw) ? raw.filter(Boolean) : raw ? [raw] : []
      return list
    })

    const summaryPoint = computed(() => {
      const first = selectedValues.value[0] || currentDate.value
      const normalized = first.length === 4 ? `${first}-01-01` : first.length === 7 ? `${first}-01` : first
      return dayjs(normalized)
    })
    const summaryYear = computed(() => (summaryPoint.value.isValid() ? summaryPoint.value.format('YYYY') : ''))
    const summaryMonth = computed(() =>
      summaryPoint.value.isValid() ? (summaryPoint.value.format('MM') as Month) : undefined,
    )

    const slotProps = computed<Record<string, string>>(() => {
      const ptDate = summaryPoint.value
      return {
        week: ptDate.isValid() ? `${ptDate.day()}` : '0',
        year: summaryYear.value,
        month: summaryMonth.value ?? '',
        date: ptDate.isValid() ? padStart(`${ptDate.date()}`, 2, '0') : '',
      }
    })

    const summaryTitle = computed<string>(() => {
      const translate = pt || t
      if (props.range) {
        return selectedValues.value.length ? `${selectedValues.value[0]} ~ ${selectedValues.value[1] ?? '—'}` : ''
      }
      if (props.multiple) {
        return `${selectedValues.value.length}${translate('datePickerSelected')}`
      }
      if (!selectedValues.value.length) {
        return ''
      }
      if (props.type === 'year') {
        return summaryYear.value
      }
      if (props.type === 'month') {
        return summaryMonth.value ? (translate('datePickerMonthDict')?.[summaryMonth.value]?.name ?? '') : ''
      }
      if (props.type === 'quarter') {
        return summaryPoint.value.isValid()
          ? `${summaryYear.value}-Q${Math.floor(summaryPoint.value.month() / 3) + 1}`
          : ''
      }
      const ptDate = summaryPoint.value
      if (!ptDate.isValid()) {
        return ''
      }
      const weekKey = WEEK_HEADER.find((value) => value === `${ptDate.day()}`) as Week
      const weekName = translate('datePickerWeekDict')?.[weekKey]?.name ?? ''
      const monthName = summaryMonth.value ? (translate('datePickerMonthDict')?.[summaryMonth.value]?.name ?? '') : ''
      if (translate('lang') === 'zh-CN') {
        return `${ptDate.format('MM-DD')} ${weekName.slice(0, 3)}`
      }
      return `${weekName.slice(0, 3)}, ${monthName.slice(0, 3)} ${ptDate.date()}`
    })

    function handleCalendarSelect(value: string | string[]) {
      if (props.readonly) {
        return
      }
      if (props.showTime && !props.range && !props.multiple && typeof value === 'string') {
        const dateOnly = value.slice(0, 10)
        const next = combineDateAndTime(dateOnly, displayDateTimeParts.value.time, true)
        emit('update:modelValue', next)
        emit('change', next)
        return
      }
      if (props.range && props.rangeEndpoint !== undefined && typeof value === 'string') {
        if (!disabledParts()[props.rangeEndpoint]) {
          emit('endpoint-candidate', value)
        }
        return
      }
      if (props.range) {
        const locked = disabledParts()
        const single = Array.isArray(value) ? value[value.length - 1] : value
        if (!single) {
          return
        }
        if (locked[0] || locked[1]) {
          if (locked[0] && locked[1]) {
            return
          }
          const candidate = Array.isArray(props.modelValue) ? [...props.modelValue] : []
          candidate[locked[0] ? 1 : 0] = single
          emit('range-candidate', candidate)
          emit('update:modelValue', candidate)
          emit('change', candidate)
          return
        }
        if (Array.isArray(value) && value.length === 2) {
          pendingRangeStart.value = undefined
          activeIndex.value = 0
          emit('range-candidate', value)
          emit('update:modelValue', value)
          emit('change', value)
        } else {
          pendingRangeStart.value = single
          activeIndex.value = 1
          const partial = [single]
          emit('range-candidate', partial)
          emit('update:modelValue', partial)
        }
        return
      }
      emit('update:modelValue', value)
      emit('change', value)
    }

    function handleCalendarNavigate(value: string | string[]) {
      const viewport = (part: string) =>
        props.showTime && /^\d{4}-\d{2}-\d{2}$/.test(part) ? combineDateAndTime(part, '00:00:00', true) : part
      emit('update:pickerValue', Array.isArray(value) ? value.map(viewport) : viewport(value))
    }

    function monthOptionLabel(monthValue: string): string {
      const translate = (key: string) => (pt ? pt : t)(key as any)
      const dict = translate('datePickerMonthDict') as Record<Month, { abbr: string; name: string }> | undefined
      const item = dict?.[monthValue as Month]
      if (!item) {
        return monthValue
      }
      return dateMonthLabel(props.abbreviation, item.abbr, item.name)
    }

    const dateType = computed<WheelDateType>(() =>
      props.showTime
        ? 'date'
        : props.type === 'year' || props.type === 'month' || props.type === 'quarter'
          ? props.type
          : 'date',
    )
    const dateFieldIndexes = computed(() => dateWheelFieldIndexes(props.dateFields, dateType.value))
    const dateColumnLabels = computed(() => {
      const translate = (key: string) => (pt ? pt : t)(key as any)
      if (dateType.value === 'quarter') {
        return [translate('datePickerColumnYear'), translate('datePickerColumnQuarter') ?? 'Q']
      }
      const dateLabels = [
        translate('datePickerColumnYear'),
        translate('datePickerColumnMonth'),
        translate('datePickerColumnDay'),
      ]
      return dateFieldIndexes.value.map((index) => dateLabels[index])
    })

    const timeFieldIndexes = computed(() => pickerFieldIndexes(props.timeFields, timeFields, [0, 1, 2]))
    const timeOnlyColumnLabels = computed(() => {
      const translate = (key: string) => (pt ? pt : t)(key as any)
      const labels = [
        translate('datePickerColumnHour'),
        translate('datePickerColumnMinute'),
        translate('datePickerColumnSecond'),
      ]
      return timeFieldIndexes.value.map((index) => labels[index])
    })

    const activeSingleDateString = computed(() => {
      if (typeof props.modelValue === 'string' && props.modelValue) {
        return props.modelValue
      }
      const pv = Array.isArray(props.pickerValue) ? props.pickerValue[0] : props.pickerValue
      if (typeof pv === 'string' && pv) {
        return pv
      }
      return defaultDate(dateType.value)
    })

    const dateColumns = computed(() => {
      const columns = buildDateOrDateTimeColumns({
        type: dateType.value,
        showTime: false,
        useSeconds: true,
        min: props.min,
        max: props.max,
        disabledDate: props.disabledDate,
        disabledTime: props.disabledTime,
        monthLabel: dateType.value === 'month' ? monthOptionLabel : undefined,
        current: props.showTime ? displayDateTime.value : activeSingleDateString.value,
      })
      return dateFieldIndexes.value.map((index) => columns[index])
    })

    const timeOnlyColumns = computed(() => {
      const columns = buildTimeOnlyColumns(true, props.disabledTime)
      return timeFieldIndexes.value.map((index) => columns[index])
    })

    const datePickerValue = computed(() => {
      const parts = props.showTime
        ? parseDateTimeParts(displayDateTime.value, true)
        : parseDateParts(activeSingleDateString.value, dateType.value)
      return dateFieldIndexes.value.map((index) => parts[index])
    })
    const timeOnlyPickerValue = computed(() => {
      const parts = parseTimeParts(displayDateTimeParts.value.time, true)
      return timeFieldIndexes.value.map((index) => parts[index])
    })

    // Multiple mode for period types (year / month / quarter)
    const browsedMultipleYear = ref<string>()
    const browsedMultipleSub = ref<string>()
    watch(
      () => [props.type, props.pickerValue] as const,
      () => {
        browsedMultipleYear.value = undefined
        browsedMultipleSub.value = undefined
      },
    )

    function normalizePeriodKey(item: string): string {
      if (dateType.value === 'year') {
        return parseDateParts(item, 'year')[0]!
      }
      return joinDateParts(parseDateParts(item, dateType.value), dateType.value)
    }

    const activeMultipleYear = computed(() => {
      if (browsedMultipleYear.value) {
        return browsedMultipleYear.value
      }
      const pv = Array.isArray(props.pickerValue) ? props.pickerValue[0] : props.pickerValue
      const seed = selectedValues.value[0] || pv || defaultDate(dateType.value)
      return parseDateParts(seed, dateType.value)[0]!
    })

    function toggleMultiplePeriod(targetKey: string) {
      if (props.readonly || props.disabledDate?.(targetKey)) {
        return
      }
      const exists = selectedValues.value.some((item) => normalizePeriodKey(item) === targetKey)
      const next = exists
        ? selectedValues.value.filter((item) => normalizePeriodKey(item) !== targetKey)
        : [...selectedValues.value, targetKey]
      emit('update:modelValue', next)
      emit('change', next)
    }

    const multipleBaseColumns = computed(() =>
      buildDateOrDateTimeColumns({
        type: dateType.value,
        showTime: false,
        min: props.min,
        max: props.max,
        disabledDate: props.disabledDate,
        monthLabel: dateType.value === 'month' ? monthOptionLabel : undefined,
        current: dateType.value === 'year' ? activeMultipleYear.value : `${activeMultipleYear.value}-01`,
      }),
    )

    const multipleSelectedOptionValues = computed<string[]>(() => {
      if (dateType.value === 'year') {
        return selectedValues.value.map(normalizePeriodKey)
      }
      const prefix = `${activeMultipleYear.value}-`
      return selectedValues.value
        .map(normalizePeriodKey)
        .filter((k) => k.startsWith(prefix))
        .map((k) => k.slice(prefix.length))
    })

    const activeMultipleSub = computed(() => {
      const subCol = multipleBaseColumns.value[1] ?? []
      const available = subCol.map((opt) => String(opt.value))
      if (browsedMultipleSub.value && available.includes(browsedMultipleSub.value)) {
        return browsedMultipleSub.value
      }
      const chosen = multipleSelectedOptionValues.value.find((val) => available.includes(val))
      return chosen ?? available[0] ?? '01'
    })

    const multiplePickerColumns = computed<PickerColumnOption[][]>(() => {
      const cols = multipleBaseColumns.value
      if (dateType.value === 'year') {
        return [
          (cols[0] ?? []).map((opt) => ({
            ...opt,
            [onReselectOption]: () => toggleMultiplePeriod(String(opt.value)),
          })),
        ]
      }
      return [
        cols[0] ?? [],
        (cols[1] ?? []).map((opt) => ({
          ...opt,
          [onReselectOption]: () => toggleMultiplePeriod(`${activeMultipleYear.value}-${opt.value}`),
        })),
      ]
    })

    const multiplePickerValue = computed(() =>
      dateType.value === 'year' ? [activeMultipleYear.value] : [activeMultipleYear.value, activeMultipleSub.value],
    )

    function handleMultiplePickerChange(values: (string | number)[]) {
      if (props.readonly) {
        return
      }
      if (dateType.value === 'year') {
        const y = String(values[0] ?? '')
        if (!y) {
          return
        }
        browsedMultipleYear.value = y
        toggleMultiplePeriod(y)
        return
      }
      const nextYear = String(values[0] ?? activeMultipleYear.value)
      const nextSub = String(values[1] ?? activeMultipleSub.value)
      if (nextYear !== activeMultipleYear.value) {
        browsedMultipleYear.value = nextYear
        browsedMultipleSub.value = nextSub
        handleCalendarNavigate(`${nextYear}-${nextSub}`)
        return
      }
      browsedMultipleSub.value = nextSub
      toggleMultiplePeriod(`${nextYear}-${nextSub}`)
    }

    // Standalone `<MpDatePicker range type="year|month|quarter" />` paired wheel support
    const periodRangeLabels = computed(() => {
      const translate = (key: string) => (pt ? pt : t)(key as any)
      return props.type === 'quarter'
        ? [
            translate('quarterRangeStart') || translate('dateRangeStart'),
            translate('quarterRangeEnd') || translate('dateRangeEnd'),
          ]
        : [translate('dateRangeStart'), translate('dateRangeEnd')]
    })
    const periodRangeEndpoints = computed(() => {
      const raw = Array.isArray(props.modelValue) ? props.modelValue : []
      const pv = Array.isArray(props.pickerValue) ? props.pickerValue : [props.pickerValue, props.pickerValue]
      return [0, 1].map((idx) => raw[idx] || pv[idx] || pv[0] || defaultDate(dateType.value))
    })
    const periodRangeEndpointValues = computed(() => {
      const raw = Array.isArray(props.modelValue) ? props.modelValue : []
      return [raw[0] || '', raw[1] || '']
    })
    const periodRangeEditors = computed(() =>
      periodRangeEndpoints.value.map((current, index) => {
        const parts = parseDateParts(current, dateType.value)
        const allCols = buildDateOrDateTimeColumns({
          type: dateType.value,
          showTime: false,
          min: props.min,
          max: props.max,
          disabledDate: props.disabledDate,
          monthLabel: dateType.value === 'month' ? monthOptionLabel : undefined,
          current,
        })
        const cols = dateFieldIndexes.value.map((i) => allCols[i])
        const val = dateFieldIndexes.value.map((i) => parts[i])
        const locked = Boolean(disabledParts()[index])
        return {
          parts,
          value: val,
          columns: locked
            ? val.map((v, colIdx) => {
                const match = cols[colIdx]?.find((o) => String(o.value) === String(v))
                return [{ text: match?.text ?? v, value: v, disabled: true }]
              })
            : cols,
        }
      }),
    )
    const periodPairedColumns = computed(() => periodRangeEditors.value.flatMap((editor) => editor.columns))
    const periodPairedValue = computed(() => periodRangeEditors.value.flatMap((editor) => editor.value))

    function handlePeriodPairedChange(values: (string | number)[]) {
      if (props.readonly) {
        return
      }
      const count = dateFieldIndexes.value.length
      const order = activeIndex.value === 1 ? [1, 0] : [0, 1]
      for (const index of order) {
        const editor = periodRangeEditors.value[index]!
        const slice = values.slice(index * count, (index + 1) * count)
        if (!disabledParts()[index] && slice.some((v, col) => String(v) !== String(editor.value[col]))) {
          activeIndex.value = index
          const merged = mergeDateWheelFields(editor.parts.slice(0, 3), dateFieldIndexes.value, slice)
          const aligned = alignDatePartsToColumns(merged, dateType.value, {
            min: props.min,
            max: props.max,
            disabledDate: props.disabledDate,
            monthLabel: dateType.value === 'month' ? monthOptionLabel : undefined,
          })
          const nextEndpoint = joinDateParts(aligned, dateType.value)
          if (props.disabledDate?.(nextEndpoint)) {
            return
          }
          const raw = Array.isArray(props.modelValue) ? props.modelValue : []
          const next = [
            raw[0] || joinDateParts(periodRangeEditors.value[0]!.parts, dateType.value),
            raw[1] || joinDateParts(periodRangeEditors.value[1]!.parts, dateType.value),
          ]
          next[index] = nextEndpoint
          emit('range-candidate', next)
          emit('update:modelValue', next)
          emit('change', next)
          return
        }
      }
    }

    const pickerBindingProps = computed(() => dateWheelOptions(props.pickerProps))
    const timeExpanded = ref(false)
    const pickerTimeView = ref(false)
    watch(
      () => props.showTime,
      (enabled) => {
        if (!enabled) {
          timeExpanded.value = false
          pickerTimeView.value = false
        }
      },
    )
    const floatingOptionCount = computed(() => (timeExpanded.value ? (pickerBindingProps.value.optionCount ?? 6) : 1))

    const pickerWheelColumnLabels = computed(() =>
      props.showTime && pickerTimeView.value ? timeOnlyColumnLabels.value : dateColumnLabels.value,
    )
    const pickerWheelColumns = computed(() =>
      props.showTime && pickerTimeView.value ? timeOnlyColumns.value : dateColumns.value,
    )
    const pickerWheelValue = computed(() =>
      props.showTime && pickerTimeView.value ? timeOnlyPickerValue.value : datePickerValue.value,
    )

    function handlePickerWheelChange(values: (string | number)[]) {
      if (props.readonly) {
        return
      }
      if (!props.showTime) {
        handleDateWheelChange(values)
        return
      }
      if (pickerTimeView.value) {
        handleTimeOnlyPickerChange(values)
        return
      }
      const parts = parseDateTimeParts(displayDateTime.value, true)
      const dateParts = mergeDateWheelFields(parts.slice(0, 3), dateFieldIndexes.value, values)
      const aligned = alignDatePartsToColumns(dateParts, 'date', {
        min: props.min,
        max: props.max,
        disabledDate: props.disabledDate,
      })
      const next = joinDateTimeParts([...aligned, ...parts.slice(3)], true)
      emit('update:modelValue', next)
      emit('change', next)
    }
    function handleDateWheelChange(values: (string | number)[]) {
      if (props.readonly) {
        return
      }
      const parts = parseDateParts(activeSingleDateString.value, dateType.value)
      const dateParts = mergeDateWheelFields(parts.slice(0, 3), dateFieldIndexes.value, values)
      const aligned = alignDatePartsToColumns(dateParts, dateType.value, {
        min: props.min,
        max: props.max,
        disabledDate: props.disabledDate,
        monthLabel: dateType.value === 'month' ? monthOptionLabel : undefined,
      })
      const next = joinDateParts(aligned, dateType.value)
      if (props.disabledDate?.(next)) {
        return
      }
      emit('update:modelValue', next)
      emit('change', next)
    }

    function handleTimeOnlyPickerChange(values: (string | number)[]) {
      if (props.readonly) {
        return
      }
      const time = joinTimeParts(
        mergePickerFields(parseTimeParts(displayDateTimeParts.value.time, true), timeFieldIndexes.value, values),
        true,
      )
      const next = combineDateAndTime(displayDateTimeParts.value.date, time, true)
      emit('update:modelValue', next)
      emit('change', next)
    }

    function showDateSummary() {
      gridEl.value?.resetDrilldown()
    }

    return {
      onColumnsKeydown: (event: KeyboardEvent) => navigateTemporalColumns(event, '.mp-picker__column[role=listbox]'),
      gridEl,
      currentDate,
      showCurrent,
      activeIndex,
      disabledParts,
      isPickerMode,
      isPeriodMultipleMode,
      isPeriodRangeMode,
      calendarMode,
      showCalendarFloatingTime,
      isCalendarTime,
      usesViewport,
      showTitleHeader,
      calendarModelValue,
      selectedValues,
      summaryYear,
      summaryMonth,
      summaryTitle,
      slotProps,
      displayDateTimeParts,
      pickerTimeView,
      dateColumnLabels,
      pickerWheelColumnLabels,
      pickerWheelColumns,
      pickerWheelValue,
      multipleSelectedOptionValues,
      multiplePickerColumns,
      multiplePickerValue,
      handleMultiplePickerChange,
      periodRangeLabels,
      periodRangeEndpointValues,
      periodPairedColumns,
      periodPairedValue,
      handlePeriodPairedChange,
      timeOnlyColumnLabels,
      timeOnlyColumns,
      timeOnlyPickerValue,
      pickerBindingProps,
      timeExpanded,
      floatingOptionCount,
      handlePickerWheelChange,
      handleTimeOnlyPickerChange,
      handleCalendarSelect,
      handleCalendarNavigate,
      showDateSummary,
      pt,
      t,
      n,
      classes,
      formatElevation,
    }
  },
})
</script>
