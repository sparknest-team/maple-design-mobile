import { defaultLocaleReady, t } from './state'
import { temporalText } from './temporal-text'
import {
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
  defaultFieldDateRangeEnd,
  defaultFieldDateRangeStart,
} from './zh-CN'

const defaults: Record<string, ReturnType<typeof t>> = {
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
  'dateQuick.open': '快捷选择',
  'dateQuick.tab': '快捷',
  'dateQuick.custom': '自定义',
  'fieldPresentation.rangeStart': '开始',
  'fieldPresentation.rangeEnd': '结束',
  dateRangeByEndpoint: '按起止',
  dateRangeByPart: '按日期和时间',
  datePickerHint: defaultDateTextDatePickerHint,
  datePickerColumnYear: defaultDateTextDatePickerColumnYear,
  datePickerColumnMonth: defaultDateTextDatePickerColumnMonth,
  datePickerColumnQuarter: defaultDateTextDatePickerColumnQuarter,
  datePickerColumnDay: defaultDateTextDatePickerColumnDay,
  timePickerHint: defaultDateTextTimePickerHint,
  dateRangePlaceholder: '请选择日期范围',
  rangeStartPlaceholder: defaultDateTextRangeStartPlaceholder,
  rangeEndPlaceholder: defaultDateTextRangeEndPlaceholder,
  datePickerMonthDict: defaultDateTextDatePickerMonthDict,
  datePickerWeekDict: defaultDateTextDatePickerWeekDict,
  quarterRangeStart: '开始季度',
  quarterRangeEnd: '结束季度',
  dateRangeStart: defaultFieldDateRangeStart,
  dateRangeEnd: defaultFieldDateRangeEnd,
  lang: 'zh-CN',
}
export function dateText(key: string): ReturnType<typeof t> {
  const value = t(key)
  if (defaultLocaleReady.value) {
    return value
  }
  return value ?? (Object.prototype.hasOwnProperty.call(defaults, key) ? defaults[key] : temporalText(key))
}
