import {
  defaultFieldPickerConfirmButtonText,
  defaultFieldPickerTitle,
  defaultFieldTimeRangeEnd,
  defaultFieldTimeRangeStart,
} from './defaults/field'
import {
  defaultTemporalHour,
  defaultTemporalMinute,
  defaultTemporalNextDay,
  defaultTemporalNow,
  defaultTemporalOrderError,
  defaultTemporalPickerCancel,
  defaultTemporalSecond,
} from './defaults/temporal'
import { defaultLocaleReady, t } from './state'

export const temporalDefaults: Record<string, string> = {
  pickerTitle: defaultFieldPickerTitle,
  pickerConfirmButtonText: defaultFieldPickerConfirmButtonText,
  timeRangeStart: defaultFieldTimeRangeStart,
  timeRangeEnd: defaultFieldTimeRangeEnd,
  pickerCancelButtonText: defaultTemporalPickerCancel,
  timeRangeOrderError: defaultTemporalOrderError,
  datePickerNowButtonText: defaultTemporalNow,
  datePickerColumnHour: defaultTemporalHour,
  datePickerColumnMinute: defaultTemporalMinute,
  datePickerColumnSecond: defaultTemporalSecond,
  timeRangeNextDay: defaultTemporalNextDay,
}

export function temporalText(key: string): ReturnType<typeof t> {
  const value = t(key)
  return defaultLocaleReady.value
    ? value
    : (value ?? (Object.prototype.hasOwnProperty.call(temporalDefaults, key) ? temporalDefaults[key] : undefined))
}
