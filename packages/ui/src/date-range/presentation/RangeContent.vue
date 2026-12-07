<template>
  <div
    :class="
      classes(
        n(),
        formatElevation(elevation, 2),
        [showTime, n('--with-time')],
        [byPart, n('--by-part')],
        [resolvedPresentation !== 'picker', n('--calendar')],
      )
    "
    @keydown="onColumnsKeydown"
  >
    <RangeEndpointSwitch
      v-if="singleEndpoint"
      :class="n('summaries')"
      :button-class="n('summary')"
      :labels="summaryLabels"
      :active-index="activeIndex"
      :locked="disabledParts()"
      @activate="selectEndpoint"
    >
      <template #default="{ index }">
        <span :class="n('summary-date')">{{ summaryDisplays[index].date }}</span>
      </template>
    </RangeEndpointSwitch>

    <DateRangeQuickPanel v-if="quick?.open.value" @choose="focusKind = 'date'" />
    <div
      v-if="!quick?.open.value && focusKind === 'date'"
      :class="classes(n('date-content'), [showTime && !byPart, n('date-content--with-time')])"
    >
      <div :class="n('date-main')">
        <template v-if="resolvedPresentation === 'picker' && !byPart">
          <div :class="n('column-labels')">
            <span v-for="label in dateColumnLabels" :key="label" :class="n('column-label')">{{ label }}</span>
          </div>
          <mp-picker
            :key="`date-${activeIndex}-${type}`"
            :class="n('date-wheel')"
            v-bind="pickerBindingProps"
            :toolbar="false"
            :disabled="readonly || currentLocked"
            :columns="dateColumns"
            :model-value="datePickerValue"
            @change="handleDatePickerChange"
          />
        </template>
        <CalendarViewport
          v-else-if="interactiveMode !== 'page' && type === 'date'"
          :locale="calendarLocale"
          :mode="interactiveMode"
          :use-virtual-scroll="useVirtualScroll"
          :model-value="singleEndpoint ? calendarValues[activeIndex] : calendarValues"
          :picker-value="pickerValue"
          :range="!singleEndpoint"
          :range-endpoint="singleEndpoint ? undefined : activeIndex === 1 ? 1 : 0"
          :min="min"
          :max="max"
          :day-start-of-week="dayStartOfWeek"
          :today="currentDate"
          :readonly="readonly || currentLocked"
          :disabled-date="currentDisabledDate"
          @select="handleViewportEndpoint"
          @navigate="emitPickerViewport"
        />
        <CalendarContent
          v-else
          ref="calendar"
          :highlight-range="byPart"
          v-bind="datePickerBindingProps"
          range
          :range-endpoint="activeIndex === 1 ? 1 : 0"
          :model-value="calendarValues"
          :picker-value="pickerValue"
          :type="type"
          :empty-selection="singleEndpoint && !calendarValues[activeIndex]"
          :min="min"
          :max="max"
          :disabled-date="currentDisabledDate"
          :readonly="readonly || currentLocked"
          :elevation="false"
          @endpoint-candidate="handleCalendarEndpoint"
          @update:picker-value="emitPickerViewport"
        />
      </div>
      <div v-if="showTime && !byPart" :class="n('quick-time')">
        <mp-picker
          :key="`quick-${activeIndex}`"
          :class="n('quick-time-wheel')"
          v-bind="pickerBindingProps"
          :toolbar="false"
          :title="translate('timePickerHint')"
          :option-count="pickerBindingProps.optionCount ?? 7"
          :disabled="readonly || currentLocked || !quickTimeOptions.length"
          :columns="[quickTimeColumns]"
          :model-value="quickTimeValue"
          @change="handleQuickTimeChange"
        />
      </div>
    </div>

    <div v-if="!quick?.open.value && showTime && focusKind === 'time'" :class="n('datetime-picker')">
      <PairedTimeWheel
        v-if="byPart"
        :column-labels="timeColumnLabels"
        :endpoint-labels="summaryLabels"
        :endpoint-values="summaryDisplays.map((endpoint) => endpoint.time)"
        :active-index="activeIndex"
        :disabled="readonly"
        :locked="disabledParts()"
        :picker-columns="pairedTimeColumns"
        :picker-value="pairedTimeValue"
        :picker-binding-props="pickerBindingProps"
        @activate="activeIndex = $event"
        @change="handlePairedTimeChange"
      />
      <div v-else :class="n('time-group')" role="group" :aria-label="summaryLabels[activeIndex]">
        <div :class="n('column-labels')">
          <span v-for="label in timeColumnLabels" :key="label" :class="n('column-label')">{{ label }}</span>
        </div>
        <mp-picker
          :key="`detail-${activeIndex}-${timeFields?.join()}`"
          :class="n('time-wheel')"
          v-bind="pickerBindingProps"
          :toolbar="false"
          :disabled="readonly || currentLocked"
          :columns="timeColumns"
          :model-value="timePickerValue"
          @change="handleTimePickerChange($event)"
        />
      </div>
    </div>

    <TemporalCurrent
      v-if="showTime"
      prefix="date-range-picker"
      :switch-value="rangeSwitchValue"
      toggle-only
      show-time
      :view="focusKind"
      @update:view="selectView"
    >
      <DateQuickButton
        v-if="quick?.enabled.value"
        :open="quick.open.value"
        :disabled="quick.blocked.value"
        @click="quick.toggle"
      />
      <p v-if="orderError" class="mp-date-panel__order-error" role="alert">{{ orderError }}</p>
    </TemporalCurrent>
    <div v-if="$slots.actions" :class="n('actions')"><slot name="actions" /></div>
  </div>
</template>

<script lang="ts">
import RangeEndpointSwitch from '../../_components/temporal-panel/RangeEndpointSwitch.vue'
import { computed, defineComponent, ref, shallowRef, watch, type PropType } from 'vue'
import dayjs from 'dayjs'
import { mergePickerFields, pickerFieldIndexes, timeFields } from '../../_components/picker-field/fields'
import { useRangeDisabledParts, useRangeFieldIndex } from '../../_components/picker-field/mobile-range-field-context'
import PairedTimeWheel from '../../_components/temporal-panel/PairedTimeWheel.vue'
import TemporalCurrent from '../../_components/picker-field/TemporalCurrent.vue'
import { navigateTemporalColumns } from '../../_utils/temporal-keyboard'
import { dateWheelFieldIndexes, mergeDateWheelFields } from '../../date/date-wheel-fields'
import DateQuickButton from '../../date/DateQuickButton.vue'
import DateRangeQuickPanel from '../../date/DateRangeQuickPanel.vue'
import {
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
} from '../../date/datetime'
import CalendarContent from '../../date/presentation/CalendarContent.vue'
import CalendarViewport from '../../date/presentation/CalendarViewport.vue'
import { useQuickTime } from '../../date/quick-time'
import { useRangeQuickPanel } from '../../date/range-quick-selection'
import type { DisabledTime } from '../../date/time-constraints'
import { dateWheelOptions } from '../../date/wheel-options'
import { injectLocaleProvider } from '../../locale-provider/provide'
import { dateText as t } from '../../locale/date-text'
import MpPicker from '../../picker/base'
import { createNamespace, formatElevation } from '../../utils/components'
import { dateRangeCalendarOptions } from '../calendar-options'
import { props } from '../presentation-props'

const { name, n, classes } = createNamespace('date-range-picker')
type CalendarSummary = Pick<InstanceType<typeof CalendarContent>, 'showDateSummary'>
export default defineComponent({
  name,
  components: {
    RangeEndpointSwitch,
    PairedTimeWheel,
    MpPicker,
    CalendarContent,
    CalendarViewport,
    TemporalCurrent,
    DateQuickButton,
    DateRangeQuickPanel,
  },
  props: {
    ...props,
    calendarLocale: String,
    orderError: String,
    currentDate: String,
    rangeDisabledTime: Array as PropType<DisabledTime[]>,
    rangeDisabledDate: Array as PropType<((value: string) => boolean)[]>,
  },
  emits: ['change', 'update:modelValue', 'update:pickerValue'],
  setup(props, { emit }) {
    const { t: pt } = injectLocaleProvider()
    const translate = (key: string) => pt?.(key) ?? t(key)
    const quick = useRangeQuickPanel()
    const disabledParts = useRangeDisabledParts()
    const activeIndex = useRangeFieldIndex()
    const currentLocked = computed(() => Boolean(disabledParts()[activeIndex.value]))
    const focusKind = ref<'date' | 'time'>('date')
    watch(
      () => props.showTime,
      (showTime) => {
        if (!showTime) {
          focusKind.value = 'date'
        }
      },
    )
    const byPart = computed(() => props.rangeGrouping === 'part')
    const singleEndpoint = computed(() => props.rangeGrouping === 'endpoint')
    const calendar = shallowRef<CalendarSummary>()
    const resolvedPresentation = computed(() => (props.presentation === 'picker' ? 'picker' : 'calendar'))
    const fallbackValue = () => (props.showTime ? defaultDateTime(true) : defaultDate(props.type))
    const endpointValues = computed(() => [0, 1].map((index) => props.modelValue[index] || ''))
    const pendingEndTime = ref('')
    watch(
      () => [byPart.value, ...endpointValues.value] as const,
      () => {
        if (byPart.value && focusKind.value === 'date') {
          activeIndex.value = endpointValues.value[0] && !endpointValues.value[1] ? 1 : disabledParts()[0] ? 1 : 0
        }
      },
      { immediate: true },
    )
    const currentValue = computed(() => endpointValues.value[activeIndex.value] || fallbackValue())
    const currentDisplay = computed(() => splitDateTimeDisplay(currentValue.value, true))
    const summaryDisplays = computed(() =>
      endpointValues.value.map((value, index) =>
        !value
          ? { date: translate(index === 0 ? 'rangeStartPlaceholder' : 'rangeEndPlaceholder'), time: '' }
          : props.showTime
            ? splitDateTimeDisplay(value, timeFieldIndexes.value.includes(2))
            : { date: value, time: '' },
      ),
    )
    const rangeSwitchValue = computed(() => {
      const values = summaryDisplays.value.map(({ date, time }, index) =>
        focusKind.value === 'date' ? time : endpointValues.value[index] && date,
      )
      if (singleEndpoint.value) {
        return values[activeIndex.value]
      }
      return values.some(Boolean) ? values.map((value) => value || '—').join(' – ') : undefined
    })
    const summaryLabels = computed(() =>
      props.showTime
        ? [translate('timeRangeStart'), translate('timeRangeEnd')]
        : [translate('dateRangeStart'), translate('dateRangeEnd')],
    )
    const calendarValues = computed(() =>
      endpointValues.value.map((value) =>
        props.showTime && value ? splitDateTimeDisplay(value, timeFieldIndexes.value.includes(2)).date : value,
      ),
    )
    const currentDisabledDate = computed(() => props.rangeDisabledDate?.[activeIndex.value] ?? props.disabledDate)
    const currentTimeRules = computed(() => props.rangeDisabledTime?.[activeIndex.value] ?? props.disabledTime)
    const datePickerBindingProps = computed(() => ({
      ...dateRangeCalendarOptions(props.datePickerProps),
      presentation: 'calendar' as const,
      dayStartOfWeek: props.dayStartOfWeek,
      abbreviation: props.abbreviation,
    }))
    const pickerBindingProps = computed(() => dateWheelOptions(props.pickerProps))
    const dateType = computed(() => (props.showTime ? 'date' : props.type))
    const dateFieldIndexes = computed(() => dateWheelFieldIndexes(props.dateFields, dateType.value))
    const dateColumnLabels = computed(() => {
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
      }),
    )
    const dateColumns = computed(() => dateFieldIndexes.value.map((index) => allDateColumns.value[index]))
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
        const display = splitDateTimeDisplay(value || fallbackValue(), true)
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
      for (const [index, editor] of timeEditors.value.entries()) {
        const next = values.slice(index * count, (index + 1) * count)
        if (!disabledParts()[index] && next.some((value, column) => value !== editor.value[column])) {
          handleTimePickerChange(next, index)
          return
        }
      }
    }
    const timeColumns = computed(() => timeEditors.value[activeIndex.value].columns)
    const timePickerValue = computed(() => timeEditors.value[activeIndex.value].value)
    const {
      options: quickTimeOptions,
      columns: quickTimeColumns,
      value: quickTimeValue,
    } = useQuickTime(
      computed(() => currentDisplay.value.time),
      currentTimeRules,
      handleQuickTimeChange,
    )
    function emitPickerViewport(value: string | string[]) {
      // The inner calendar emits dates; the range owner validates datetime viewports.
      // Adapt navigation only, leaving the selected endpoints and their times untouched.
      const viewport = (date: string) =>
        props.showTime && /^\d{4}-\d{2}-\d{2}$/.test(date) ? combineDateAndTime(date, '00:00:00', true) : date
      // Endpoint editors emit one visible date, while the range owner requires a viewport pair.
      const values = Array.isArray(value)
        ? value
        : [
            value,
            dayjs(value)
              .add(1, props.type === 'year' ? 'year' : 'month')
              .format(props.type === 'year' ? 'YYYY' : props.type === 'month' ? 'YYYY-MM' : 'YYYY-MM-DD'),
          ]
      emit('update:pickerValue', values.map(viewport))
    }
    function navigateToEndpoint() {
      if ((resolvedPresentation.value === 'picker' && !byPart.value) || !endpointValues.value[activeIndex.value]) {
        return
      }
      calendar.value?.showDateSummary()
      const unit = props.type === 'date' || props.showTime ? 'month' : 'year'
      const date = dayjs(currentDisplay.value.date).startOf(unit)
      const format = props.showTime
        ? 'YYYY-MM-DD HH:mm:ss'
        : props.type === 'year'
          ? 'YYYY'
          : props.type === 'month'
            ? 'YYYY-MM'
            : 'YYYY-MM-DD'
      emitPickerViewport([date.format(format), date.add(1, unit).format(format)])
    }
    function selectEndpoint(index: number) {
      if (quick) {
        quick.open.value = false
      }
      activeIndex.value = index === 1 ? 1 : 0
      if (focusKind.value === 'date') {
        navigateToEndpoint()
      }
    }
    function selectView(kind: 'date' | 'time') {
      if (quick) {
        quick.open.value = false
      }
      focusKind.value = kind
      if (kind === 'date') {
        navigateToEndpoint()
      }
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
      const parts = mergeDateWheelFields(
        parseDateParts(currentValue.value, dateType.value),
        dateFieldIndexes.value,
        values,
      )
      handleCalendarEndpoint(joinDateParts(parts, dateType.value))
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
    function handleQuickTimeChange(values: (string | number)[]) {
      const time = String(values[0])
      if (!quickTimeOptions.value.some((option) => option.value === time)) {
        return
      }
      updateEndpoint(combineDateAndTime(currentDisplay.value.date, time + ':00', true), 'time')
    }
    return {
      onColumnsKeydown: (event: KeyboardEvent) => navigateTemporalColumns(event, '.mp-picker__column[role=listbox]'),
      n,
      quick,
      classes,
      formatElevation,
      translate,
      activeIndex,
      currentLocked,
      disabledParts,
      byPart,
      singleEndpoint,
      pairedTimeValue,
      pairedTimeColumns,
      handlePairedTimeChange,
      focusKind,
      calendar,
      summaryDisplays,
      rangeSwitchValue,
      summaryLabels,
      resolvedPresentation,
      calendarValues,
      currentDisabledDate,
      datePickerBindingProps,
      pickerBindingProps,
      dateColumnLabels,
      dateColumns,
      datePickerValue,
      timeColumnLabels,
      timeColumns,
      timePickerValue,
      quickTimeOptions,
      quickTimeColumns,
      quickTimeValue,
      emitPickerViewport,
      selectEndpoint,
      selectView,
      handleCalendarEndpoint,
      handleViewportEndpoint,
      handleDatePickerChange,
      handleTimePickerChange,
      handleQuickTimeChange,
    }
  },
})
</script>
