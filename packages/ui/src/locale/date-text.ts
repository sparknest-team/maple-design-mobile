import {
  defaultDateQuickCustom,
  defaultDateQuickOpen,
  defaultDateQuickTab,
  defaultDateRangeByEndpoint,
  defaultDateRangeByPart,
  defaultDateRangePlaceholder,
  defaultDateTextDatePickerColumnDay,
  defaultDateTextDatePickerColumnMonth,
  defaultDateTextDatePickerColumnQuarter,
  defaultDateTextDatePickerColumnYear,
  defaultDateTextDatePickerHint,
  defaultDateTextDatePickerMonthDict,
  defaultDateTextDatePickerNextMonth,
  defaultDateTextDatePickerNextPeriod,
  defaultDateTextDatePickerNextWeek,
  defaultDateTextDatePickerNextYear,
  defaultDateTextDatePickerPreviousMonth,
  defaultDateTextDatePickerPreviousPeriod,
  defaultDateTextDatePickerPreviousWeek,
  defaultDateTextDatePickerPreviousYear,
  defaultDateTextDatePickerSelected,
  defaultDateTextDatePickerWeekDict,
  defaultDateTextDateRangeOrderError,
  defaultDateTextDateTimeRangeOrderError,
  defaultDateTextRangeEndPlaceholder,
  defaultDateTextRangeStartPlaceholder,
  defaultDateTextTimePickerHint,
  defaultQuarterRangeEnd,
  defaultQuarterRangeStart,
} from './defaults/date'
import {
  defaultFieldDateRangeEnd,
  defaultFieldDateRangeStart,
  defaultFieldRangeEnd,
  defaultFieldRangeStart,
} from './defaults/field'
import { defaultLocaleReady, t } from './state'
import { temporalDefaults, temporalText } from './temporal-text'

const ownDateDefaults: Record<string, ReturnType<typeof t>> = {
  datePickerPreviousWeek: defaultDateTextDatePickerPreviousWeek,
  datePickerNextWeek: defaultDateTextDatePickerNextWeek,
  datePickerPreviousMonth: defaultDateTextDatePickerPreviousMonth,
  datePickerNextMonth: defaultDateTextDatePickerNextMonth,
  datePickerPreviousYear: defaultDateTextDatePickerPreviousYear,
  datePickerNextYear: defaultDateTextDatePickerNextYear,
  datePickerPreviousPeriod: defaultDateTextDatePickerPreviousPeriod,
  datePickerNextPeriod: defaultDateTextDatePickerNextPeriod,
  datePickerSelected: defaultDateTextDatePickerSelected,
  dateRangeOrderError: defaultDateTextDateRangeOrderError,
  dateTimeRangeOrderError: defaultDateTextDateTimeRangeOrderError,
  'dateQuick.open': defaultDateQuickOpen,
  'dateQuick.tab': defaultDateQuickTab,
  'dateQuick.custom': defaultDateQuickCustom,
  'fieldPresentation.rangeStart': defaultFieldRangeStart,
  'fieldPresentation.rangeEnd': defaultFieldRangeEnd,
  dateRangeByEndpoint: defaultDateRangeByEndpoint,
  dateRangeByPart: defaultDateRangeByPart,
  datePickerHint: defaultDateTextDatePickerHint,
  datePickerColumnYear: defaultDateTextDatePickerColumnYear,
  datePickerColumnMonth: defaultDateTextDatePickerColumnMonth,
  datePickerColumnQuarter: defaultDateTextDatePickerColumnQuarter,
  datePickerColumnDay: defaultDateTextDatePickerColumnDay,
  timePickerHint: defaultDateTextTimePickerHint,
  dateRangePlaceholder: defaultDateRangePlaceholder,
  rangeStartPlaceholder: defaultDateTextRangeStartPlaceholder,
  rangeEndPlaceholder: defaultDateTextRangeEndPlaceholder,
  datePickerMonthDict: defaultDateTextDatePickerMonthDict,
  datePickerWeekDict: defaultDateTextDatePickerWeekDict,
  quarterRangeStart: defaultQuarterRangeStart,
  quarterRangeEnd: defaultQuarterRangeEnd,
  dateRangeStart: defaultFieldDateRangeStart,
  dateRangeEnd: defaultFieldDateRangeEnd,
  lang: 'zh-CN',
}

export const dateDefaults: Record<string, ReturnType<typeof t>> = {
  ...temporalDefaults,
  ...ownDateDefaults,
}

export function dateText(key: string): ReturnType<typeof t> {
  const value = t(key)
  if (defaultLocaleReady.value) {
    return value
  }
  return (
    value ?? (Object.prototype.hasOwnProperty.call(ownDateDefaults, key) ? ownDateDefaults[key] : temporalText(key))
  )
}
