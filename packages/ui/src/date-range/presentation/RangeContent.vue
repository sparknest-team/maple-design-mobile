<template>
  <div
    :class="
      classes(
        n(),
        formatElevation(elevation, 2),
        [showTime, n('--with-time')],
        [byPart, n('--by-part')],
        [!isPureWheel && !isPairedPeriodWheel, n('--calendar')],
      )
    "
    @keydown="onColumnsKeydown"
  >
    <div
      :class="
        classes(
          n('date-content'),
          [showTime && !isPureWheel && !isPairedPeriodWheel, n('date-content--with-time')],
          [showTime && !isPureWheel && !isPairedPeriodWheel && timeExpanded, n('date-content--time-expanded')],
        )
      "
    >
      <div :class="n('date-main')">
        <template v-if="isPureWheel">
          <div v-if="showTime" class="mp-date-wheel__views mp-range-endpoint-switch">
            <button
              type="button"
              :aria-label="translate('datePickerHint')"
              :disabled="readonly || currentLocked"
              :aria-pressed="!pickerTimeView"
              @click="pickerTimeView = false"
            >
              {{ currentDisplay.date }}
            </button>
            <button
              type="button"
              :aria-label="translate('timePickerHint')"
              :disabled="readonly || currentLocked"
              :aria-pressed="pickerTimeView"
              @click="pickerTimeView = true"
            >
              {{ currentDisplay.time }}
            </button>
          </div>
          <div
            :class="
              classes(n('pure-wheel-area'), [Boolean(showTime && wheelNow?.show.value), 'mp-temporal-wheel-with-now'])
            "
          >
            <div :class="n('column-labels')">
              <span
                v-for="label in showTime && pickerTimeView ? timeColumnLabels : dateColumnLabels"
                :key="label"
                :class="n('column-label')"
                >{{ label }}</span
              >
            </div>
            <mp-picker
              :key="`wheel-${activeIndex}-${type}-${showTime && pickerTimeView ? 'time' : 'date'}`"
              :class="showTime && pickerTimeView ? n('time-wheel') : n('date-wheel')"
              v-bind="pickerBindingProps"
              :toolbar="false"
              :disabled="readonly || currentLocked"
              :columns="showTime && pickerTimeView ? timeColumns : dateColumns"
              :model-value="showTime && pickerTimeView ? timePickerValue : datePickerValue"
              @change="showTime && pickerTimeView ? handleTimePickerChange($event) : handleDatePickerChange($event)"
            />
            <div v-if="showTime && wheelNow?.show.value" class="mp-temporal-wheel-now">
              <mp-button
                class="mp-temporal-wheel-now__button"
                variant="text"
                status="primary"
                size="sm"
                :disabled="wheelNow.disabled.value"
                @click="wheelNow.select()"
              >
                {{ nowText }}
              </mp-button>
            </div>
          </div>
        </template>
        <PairedTimeWheel
          v-else-if="isPairedPeriodWheel"
          hide-captions
          :column-labels="dateColumnLabels"
          :endpoint-labels="summaryLabels"
          :endpoint-values="summaryDisplays.map((endpoint) => endpoint.date)"
          :active-index="activeIndex"
          :disabled="readonly"
          :locked="disabledParts()"
          :picker-columns="pairedPeriodColumns"
          :picker-value="pairedPeriodValue"
          :picker-binding-props="pickerBindingProps"
          @activate="activeIndex = $event"
          @change="handlePairedPeriodChange"
        />
        <CalendarViewport
          v-else-if="(type === 'date' || type === 'week') && calendarMode !== 'page'"
          :type="type === 'week' ? 'week' : 'date'"
          :locale="calendarLocale"
          :mode="calendarMode"
          :use-virtual-scroll="useVirtualScroll"
          :model-value="calendarValues"
          :picker-value="pickerValue"
          range
          :highlight-range="byPart"
          :range-endpoint="activeIndex === 1 ? 1 : 0"
          :min="min"
          :max="max"
          :day-start-of-week="dayStartOfWeek"
          :today="currentDate"
          :show-current="showCurrent"
          :color="datePickerProps?.color"
          :readonly="readonly || currentLocked"
          :disabled-date="currentDisabledDate"
          @select="handleViewportEndpoint"
          @navigate="emitPickerViewport"
        />
        <CalendarGrid
          v-else
          ref="calendarGrid"
          :type="type"
          :locale="calendarLocale"
          :model-value="calendarValues"
          :picker-value="pickerValue"
          range
          :highlight-range="byPart"
          :range-endpoint="activeIndex === 1 ? 1 : 0"
          :min="min"
          :max="max"
          :day-start-of-week="dayStartOfWeek"
          :abbreviation="abbreviation"
          :today="currentDate"
          :show-current="showCurrent"
          :color="datePickerProps?.color"
          :touchable="datePickerProps?.touchable"
          :readonly="readonly || currentLocked"
          :disabled-date="currentDisabledDate"
          @select="handleViewportEndpoint"
          @navigate="emitPickerViewport"
        />
      </div>

      <div
        v-if="showTime && !isPureWheel && !isPairedPeriodWheel"
        :class="classes(n('floating-time'), [timeExpanded, n('floating-time--expanded')])"
      >
        <div class="mp-date-panel__time-header">
          <button
            type="button"
            class="mp-date-panel__time-toggle"
            :aria-expanded="timeExpanded"
            :aria-label="translate('timePickerHint')"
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
        <PairedTimeWheel
          v-if="byPart"
          hide-captions
          :column-labels="timeColumnLabels"
          :endpoint-labels="summaryLabels"
          :endpoint-values="summaryDisplays.map((endpoint) => endpoint.time)"
          :active-index="activeIndex"
          :disabled="readonly"
          :locked="disabledParts()"
          :picker-columns="pairedTimeColumns"
          :picker-value="pairedTimeValue"
          :picker-binding-props="floatingPickerProps"
          @activate="activeIndex = $event"
          @change="handlePairedTimeChange"
        >
          <template v-if="wheelNow?.show.value" #now>
            <mp-button
              class="mp-temporal-wheel-now__button"
              variant="text"
              status="primary"
              size="sm"
              :disabled="wheelNow.disabled.value"
              @click="wheelNow.select()"
            >
              {{ nowText }}
            </mp-button>
          </template>
        </PairedTimeWheel>
        <div
          v-else
          :class="classes(n('time-group'), [Boolean(wheelNow?.show.value), 'mp-temporal-wheel-with-now'])"
          role="group"
          :aria-label="summaryLabels[activeIndex]"
        >
          <div :class="n('column-labels')">
            <span v-for="label in timeColumnLabels" :key="label" :class="n('column-label')">{{ label }}</span>
          </div>
          <mp-picker
            :key="`detail-${activeIndex}-${timeFields?.join()}`"
            :class="n('time-wheel')"
            v-bind="floatingPickerProps"
            :toolbar="false"
            :disabled="readonly || currentLocked"
            :columns="timeColumns"
            :model-value="timePickerValue"
            @change="handleTimePickerChange($event)"
          />
          <div v-if="wheelNow?.show.value" class="mp-temporal-wheel-now">
            <mp-button
              class="mp-temporal-wheel-now__button"
              variant="text"
              status="primary"
              size="sm"
              :disabled="wheelNow.disabled.value"
              @click="wheelNow.select()"
            >
              {{ nowText }}
            </mp-button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="$slots.actions" :class="n('actions')"><slot name="actions" /></div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref, shallowRef, watch, type PropType } from 'vue'
import dayjs from 'dayjs'
import quarterOfYear from 'dayjs/plugin/quarterOfYear.js'
import { mergePickerFields, pickerFieldIndexes, timeFields } from '../../_components/picker-field/fields'
import { useRangeDisabledParts, useRangeFieldIndex } from '../../_components/picker-field/mobile-range-field-context'
import { useRangeEndpointActivation, useRangeWheelNow } from '../../_components/picker-field/range-field-context'
import PairedTimeWheel from '../../_components/temporal-panel/PairedTimeWheel.vue'
import { navigateTemporalColumns } from '../../_utils/temporal-keyboard'
import MpButton from '../../button/base'
import type { CalendarViewportMode } from '../../date/calendar-viewport-props'
import { useDateCurrent } from '../../date/date-current'
import { dateMonthLabel } from '../../date/date-labels'
import { dateWheelFieldIndexes, mergeDateWheelFields } from '../../date/date-wheel-fields'
import {
  alignDatePartsToColumns,
  buildDateOrDateTimeColumns,
  buildTimeOnlyColumns,
  combineDateAndTime,
  defaultDate,
  defaultDateTime,
  joinDateParts,
  joinTimeParts,
  parseDateParts,
  parseTimeParts,
  splitDateTimeDisplay,
  type WheelDateType,
} from '../../date/datetime'
import type { Month } from '../../date/presentation-props'
import CalendarGrid from '../../date/presentation/CalendarGrid.vue'
import CalendarViewport from '../../date/presentation/CalendarViewport.vue'
import type { DisabledTime } from '../../date/time-constraints'
import { dateWheelOptions } from '../../date/wheel-options'
import { injectLocaleProvider } from '../../locale-provider/provide'
import { dateText as t } from '../../locale/date-text'
import MpPicker from '../../picker/base'
import { createNamespace, formatElevation } from '../../utils/components'
import { props } from '../presentation-props'

dayjs.extend(quarterOfYear)

const { name, n, classes } = createNamespace('date-range-picker')
export default defineComponent({
  name,
  components: {
    PairedTimeWheel,
    MpButton,
    MpPicker,
    CalendarGrid,
    CalendarViewport,
  },
  props: {
    ...props,
    calendarLocale: String,
    currentDate: String,
    rangeDisabledTime: Array as PropType<DisabledTime[]>,
    rangeDisabledDate: Array as PropType<((value: string) => boolean)[]>,
  },
  emits: ['change', 'update:modelValue', 'update:pickerValue'],
  setup(props, { emit }) {
    const { t: pt } = injectLocaleProvider()
    const translate = (key: string) => pt?.(key) ?? t(key)
    const disabledParts = useRangeDisabledParts()
    const activeIndex = useRangeFieldIndex()
    const endpointActivation = useRangeEndpointActivation()
    const wheelNow = useRangeWheelNow()
    const nowText = computed(() => translate('datePickerNowButtonText'))
    const currentLocked = computed(() => Boolean(disabledParts()[activeIndex.value]))
    const byPart = computed(() => props.rangeGrouping === 'part')
    const singleEndpoint = computed(() => props.rangeGrouping === 'endpoint')
    const calendarGrid = shallowRef<InstanceType<typeof CalendarGrid>>()
    watch([activeIndex, () => endpointActivation?.value], () => {
      if (singleEndpoint.value) {
        calendarGrid.value?.resetDrilldown()
      }
    })
    const showCurrent = useDateCurrent(() => true)
    const isPeriodType = computed(
      () => !props.showTime && (props.type === 'year' || props.type === 'month' || props.type === 'quarter'),
    )
    const isPairedPeriodWheel = computed(() => isPeriodType.value && byPart.value)
    const isPureWheel = computed(
      () => !byPart.value && (isPeriodType.value || (props.interactiveMode === 'picker' && props.type !== 'week')),
    )
    const calendarMode = computed<CalendarViewportMode>(() =>
      props.interactiveMode === 'page' || props.interactiveMode === 'line' ? props.interactiveMode : 'scroll',
    )
    const pickerTimeView = ref(false)
    const fallbackDateType = computed<WheelDateType>(() =>
      props.type === 'year' || props.type === 'month' || props.type === 'quarter' ? props.type : 'date',
    )
    const initialDateTimeFallback = defaultDateTime(true)
    const pickerEndpointFallback = (index: number) => {
      const pv = Array.isArray(props.pickerValue)
        ? (props.pickerValue[index] ?? props.pickerValue[0])
        : props.pickerValue
      return typeof pv === 'string' && pv ? pv : ''
    }
    const fallbackValue = (index = activeIndex.value) =>
      pickerEndpointFallback(index) || (props.showTime ? initialDateTimeFallback : defaultDate(fallbackDateType.value))
    const endpointValues = computed(() => [0, 1].map((index) => props.modelValue[index] || ''))
    const pendingEndTime = ref('')
    const awaitingEnd = computed(() => Boolean(endpointValues.value[0] && !endpointValues.value[1]))
    watch(
      () => [byPart.value, awaitingEnd.value, disabledParts()[0], disabledParts()[1]] as const,
      ([isByPart, isAwaitingEnd, lockStart, lockEnd], prev) => {
        if (!isByPart) {
          return
        }
        if (lockStart && !lockEnd) {
          activeIndex.value = 1
        } else if (lockEnd && !lockStart) {
          activeIndex.value = 0
        } else if (isAwaitingEnd) {
          if (!prev || !prev[0] || !prev[1]) {
            activeIndex.value = 1
          }
        } else if (!prev || !prev[0] || prev[1]) {
          activeIndex.value = 0
        }
      },
      { immediate: true },
    )
    const currentValue = computed(() => endpointValues.value[activeIndex.value] || fallbackValue(activeIndex.value))
    const currentDisplay = computed(() => splitDateTimeDisplay(currentValue.value, true))
    const summaryDisplays = computed(() =>
      endpointValues.value.map((value, index) => {
        if (!value) {
          return { date: translate(index === 0 ? 'rangeStartPlaceholder' : 'rangeEndPlaceholder'), time: '' }
        }
        if (props.showTime) {
          return splitDateTimeDisplay(value, timeFieldIndexes.value.includes(2))
        }
        if (props.type === 'quarter') {
          const parsed = dayjs(`${value}-01`)
          return { date: parsed.isValid() ? parsed.format('YYYY-[Q]Q') : value, time: '' }
        }
        if (props.type === 'week') {
          const parsed = dayjs(value).locale(props.calendarLocale || 'en')
          return { date: parsed.isValid() ? parsed.format('gggg-wo') : value, time: '' }
        }
        return { date: value, time: '' }
      }),
    )
    const summaryLabels = computed(() =>
      props.showTime
        ? [translate('timeRangeStart'), translate('timeRangeEnd')]
        : props.type === 'quarter'
          ? [
              translate('quarterRangeStart') || translate('dateRangeStart'),
              translate('quarterRangeEnd') || translate('dateRangeEnd'),
            ]
          : [translate('dateRangeStart'), translate('dateRangeEnd')],
    )
    const calendarValues = computed(() =>
      endpointValues.value.map((value) =>
        props.showTime && value ? splitDateTimeDisplay(value, timeFieldIndexes.value.includes(2)).date : value,
      ),
    )
    const currentDisabledDate = computed(() => props.rangeDisabledDate?.[activeIndex.value] ?? props.disabledDate)
    const pickerBindingProps = computed(() => dateWheelOptions(props.pickerProps))
    const timeExpanded = ref(false)
    watch(
      () => props.showTime,
      (enabled) => {
        if (!enabled) {
          timeExpanded.value = false
          pickerTimeView.value = false
        }
      },
    )
    const floatingPickerProps = computed(() => ({
      ...pickerBindingProps.value,
      optionCount: timeExpanded.value ? (pickerBindingProps.value.optionCount ?? 6) : 1,
    }))

    function monthOptionLabel(monthValue: string): string {
      const dict = translate('datePickerMonthDict') as Record<Month, { abbr: string; name: string }> | undefined
      const item = dict?.[monthValue as Month]
      if (!item) {
        return monthValue
      }
      return dateMonthLabel(props.abbreviation, item.abbr, item.name)
    }

    const dateType = computed<WheelDateType>(() => (props.showTime ? 'date' : fallbackDateType.value))
    const dateFieldIndexes = computed(() => dateWheelFieldIndexes(props.dateFields, dateType.value))
    const dateColumnLabels = computed(() => {
      if (dateType.value === 'quarter') {
        return [translate('datePickerColumnYear'), translate('datePickerColumnQuarter') ?? 'Q']
      }
      const labels = [
        translate('datePickerColumnYear'),
        translate('datePickerColumnMonth'),
        translate('datePickerColumnDay'),
      ]
      return dateFieldIndexes.value.map((index) => labels[index])
    })
    const datePickerValue = computed(() => {
      const parts = parseDateParts(currentValue.value, dateType.value)
      return dateFieldIndexes.value.map((index) => parts[index])
    })
    const allDateColumns = computed(() =>
      buildDateOrDateTimeColumns({
        type: dateType.value,
        showTime: false,
        current: currentValue.value,
        min: props.min,
        max: props.max,
        disabledDate: currentDisabledDate.value,
        monthLabel: dateType.value === 'month' ? monthOptionLabel : undefined,
      }),
    )
    const dateColumns = computed(() => dateFieldIndexes.value.map((index) => allDateColumns.value[index]))

    // Paired period wheel columns & values for `rangeGrouping="part"` on year / month / quarter
    const periodEditors = computed(() =>
      [0, 1].map((index) => {
        const current = endpointValues.value[index] || fallbackValue(index)
        const parts = parseDateParts(current, dateType.value)
        const disabledRule = props.rangeDisabledDate?.[index] ?? props.disabledDate
        const cols = buildDateOrDateTimeColumns({
          type: dateType.value,
          showTime: false,
          current,
          min: props.min,
          max: props.max,
          disabledDate: disabledRule,
          monthLabel: dateType.value === 'month' ? monthOptionLabel : undefined,
        })
        const selectedCols = dateFieldIndexes.value.map((i) => cols[i])
        const val = dateFieldIndexes.value.map((i) => parts[i])
        return {
          current,
          parts,
          disabledRule,
          columns: selectedCols,
          value: val,
        }
      }),
    )
    const pairedPeriodValue = computed(() => periodEditors.value.flatMap((editor) => editor.value))
    const pairedPeriodColumns = computed(() =>
      periodEditors.value.flatMap((editor, index) =>
        disabledParts()[index]
          ? editor.value.map((value, colIdx) => {
              const match = editor.columns[colIdx]?.find((o) => String(o.value) === String(value))
              return [{ text: match?.text ?? value, value, disabled: true }]
            })
          : editor.columns,
      ),
    )
    function handlePairedPeriodChange(values: (string | number)[]) {
      if (props.readonly) {
        return
      }
      const count = dateFieldIndexes.value.length
      const order = activeIndex.value === 1 ? [1, 0] : [0, 1]
      for (const index of order) {
        const editor = periodEditors.value[index]!
        const nextSlice = values.slice(index * count, (index + 1) * count)
        if (
          !disabledParts()[index] &&
          nextSlice.some((value, column) => String(value) !== String(editor.value[column]))
        ) {
          activeIndex.value = index
          const merged = mergeDateWheelFields(editor.parts, dateFieldIndexes.value, nextSlice)
          const aligned = alignDatePartsToColumns(merged, dateType.value, {
            min: props.min,
            max: props.max,
            disabledDate: editor.disabledRule,
            monthLabel: dateType.value === 'month' ? monthOptionLabel : undefined,
          })
          const candidate = joinDateParts(aligned, dateType.value)
          if (editor.disabledRule?.(candidate)) {
            return
          }
          const next = [
            endpointValues.value[0] || joinDateParts(periodEditors.value[0]!.parts, dateType.value),
            endpointValues.value[1] || joinDateParts(periodEditors.value[1]!.parts, dateType.value),
          ]
          next[index] = candidate
          if (disabledParts().some((locked, i) => locked && next[i] !== endpointValues.value[i])) {
            return
          }
          emit('update:modelValue', next)
          emit('change', next)
          return
        }
      }
    }

    const timeFieldIndexes = computed(() => pickerFieldIndexes(props.timeFields, timeFields, [0, 1, 2]))
    const timeColumnLabels = computed(() => {
      const labels = [
        translate('datePickerColumnHour'),
        translate('datePickerColumnMinute'),
        translate('datePickerColumnSecond'),
      ]
      return timeFieldIndexes.value.map((index) => labels[index])
    })
    const timeEditors = computed(() =>
      endpointValues.value.map((value, index) => {
        const display = splitDateTimeDisplay(value || fallbackValue(index), true)
        const parts = parseTimeParts(display.time, true)
        const rules = props.rangeDisabledTime?.[index] ?? props.disabledTime
        const columns = buildTimeOnlyColumns(true, {
          hours: rules?.hours,
          minutes: (minute) => Boolean(rules?.minutes?.(minute, Number(parts[0]))),
          seconds: (second) => Boolean(rules?.seconds?.(second, Number(parts[0]), Number(parts[1]))),
        })
        return {
          display,
          parts,
          columns: timeFieldIndexes.value.map((i) => columns[i]),
          value: timeFieldIndexes.value.map((i) => parts[i]),
        }
      }),
    )
    const pairedTimeValue = computed(() => timeEditors.value.flatMap((editor) => editor.value))
    const pairedTimeColumns = computed(() =>
      timeEditors.value.flatMap((editor, index) =>
        disabledParts()[index] ? editor.value.map((value) => [{ text: value, value }]) : editor.columns,
      ),
    )
    function handlePairedTimeChange(values: (string | number)[]) {
      const count = timeFieldIndexes.value.length
      const order = activeIndex.value === 1 ? [1, 0] : [0, 1]
      for (const index of order) {
        const editor = timeEditors.value[index]!
        const next = values.slice(index * count, (index + 1) * count)
        if (!disabledParts()[index] && next.some((value, column) => value !== editor.value[column])) {
          handleTimePickerChange(next, index)
          return
        }
      }
    }
    const timeColumns = computed(() => timeEditors.value[activeIndex.value].columns)
    const timePickerValue = computed(() => timeEditors.value[activeIndex.value].value)

    function emitPickerViewport(value: string | string[]) {
      const viewport = (date: string) =>
        props.showTime && /^\d{4}-\d{2}-\d{2}$/.test(date) ? combineDateAndTime(date, '00:00:00', true) : date
      const unit = props.type === 'year' || props.type === 'month' || props.type === 'quarter' ? 'year' : 'month'
      const fmt =
        props.type === 'year' ? 'YYYY' : props.type === 'month' || props.type === 'quarter' ? 'YYYY-MM' : 'YYYY-MM-DD'
      const values = Array.isArray(value)
        ? value
        : [
            value,
            dayjs(value.length === 4 ? `${value}-01-01` : value.length === 7 ? `${value}-01` : value)
              .add(1, unit)
              .format(fmt),
          ]
      emit('update:pickerValue', values.map(viewport))
    }
    function updateEndpoint(value: string, part: 'date' | 'time', restartRange = false) {
      if (props.readonly || currentLocked.value) {
        return
      }
      const next = [...endpointValues.value]
      if (restartRange) {
        next[1] = ''
      }
      next[activeIndex.value] = value

      if (disabledParts().some((locked, index) => locked && next[index] !== endpointValues.value[index])) {
        return
      }
      emit('update:modelValue', next, byPart.value ? part : undefined)
      emit('change', next)
    }
    function handleViewportEndpoint(date: string | string[]) {
      if (typeof date === 'string') {
        handleCalendarEndpoint(date)
      }
    }
    function handleCalendarEndpoint(date: string) {
      if (byPart.value) {
        const locked = disabledParts()
        const choosingEnd =
          (Boolean(endpointValues.value[0] && !endpointValues.value[1]) && !locked[1]) ||
          Boolean(locked[0] && !locked[1])
        activeIndex.value = choosingEnd ? 1 : 0
      }
      if (currentDisabledDate.value?.(date)) {
        return
      }
      const restart = byPart.value && activeIndex.value === 0 && !disabledParts()[1]
      if (restart) {
        pendingEndTime.value = endpointValues.value[1] ? splitDateTimeDisplay(endpointValues.value[1], true).time : ''
      }
      const time =
        byPart.value && activeIndex.value === 1 && !endpointValues.value[1]
          ? pendingEndTime.value || currentDisplay.value.time
          : currentDisplay.value.time
      updateEndpoint(props.showTime ? combineDateAndTime(date, time, true) : date, 'date', restart)
    }
    function handleDatePickerChange(values: (string | number)[]) {
      const merged = mergeDateWheelFields(
        parseDateParts(currentValue.value, dateType.value),
        dateFieldIndexes.value,
        values,
      )
      const aligned = alignDatePartsToColumns(merged, dateType.value, {
        min: props.min,
        max: props.max,
        disabledDate: currentDisabledDate.value,
        monthLabel: dateType.value === 'month' ? monthOptionLabel : undefined,
      })
      handleCalendarEndpoint(joinDateParts(aligned, dateType.value))
    }
    function handleTimePickerChange(values: (string | number)[], index = activeIndex.value) {
      if (disabledParts()[index]) {
        return
      }
      activeIndex.value = index
      const { display, parts } = timeEditors.value[index]
      updateEndpoint(
        combineDateAndTime(
          display.date,
          joinTimeParts(mergePickerFields(parts, timeFieldIndexes.value, values), true),
          true,
        ),
        'time',
      )
    }
    return {
      onColumnsKeydown: (event: KeyboardEvent) => navigateTemporalColumns(event, '.mp-picker__column[role=listbox]'),
      n,
      classes,
      formatElevation,
      translate,
      wheelNow,
      nowText,
      activeIndex,
      currentLocked,
      disabledParts,
      byPart,
      singleEndpoint,
      pairedPeriodValue,
      pairedPeriodColumns,
      handlePairedPeriodChange,
      pairedTimeValue,
      pairedTimeColumns,
      handlePairedTimeChange,
      calendarGrid,
      summaryDisplays,
      summaryLabels,
      showCurrent,
      isPureWheel,
      isPairedPeriodWheel,
      calendarMode,
      pickerTimeView,
      currentDisplay,
      calendarValues,
      currentDisabledDate,
      pickerBindingProps,
      timeExpanded,
      floatingPickerProps,
      dateColumnLabels,
      dateColumns,
      datePickerValue,
      timeColumnLabels,
      timeColumns,
      timePickerValue,
      emitPickerViewport,
      handleCalendarEndpoint,
      handleViewportEndpoint,
      handleDatePickerChange,
      handleTimePickerChange,
    }
  },
})
</script>
