import { isDateDisabled, type DateRules } from './date-rules'
import { outputDateValue, parseDateValue, sameDateSelection } from './date-value'

/** Give empty wheel endpoints a real draft without changing an existing or locked endpoint. */
export function dateWheelDraft(
  value: Date | string | number | (Date | string | number | null | undefined)[] | null | undefined,
  options: DateRules & {
    disabled?: boolean | boolean[]
    pickerValue?: Date | string | number | (Date | string | number | null | undefined)[] | null
    defaultPickerValue?: Date | string | number | (Date | string | number | null | undefined)[] | null
  },
  range: boolean,
  now = new Date(),
): Date | string | number | (Date | string | number | null | undefined)[] | null | undefined {
  if ((!range && Array.isArray(value)) || (range && value != null && !Array.isArray(value))) {
    return value
  }
  const values = Array.isArray(value) ? [...value] : [value]
  const hadExistingEndpoint = values.some((item) => item !== undefined && item !== '' && item !== null)
  const pickerSource = options.pickerValue !== undefined ? options.pickerValue : options.defaultPickerValue
  const count = range ? 2 : 1
  const minimum = parseDateValue(options.min, options)
  const maximum = parseDateValue(options.max, options)
  const fallback = parseDateValue(now, options)
  if (!fallback || (options.min !== undefined && !minimum) || (options.max !== undefined && !maximum)) {
    return value
  }
  let changed = false
  for (let index = 0; index < count; index++) {
    if (values[index] !== undefined && values[index] !== '' && values[index] !== null) {
      continue
    }
    if (Array.isArray(options.disabled) && options.disabled[index]) {
      continue
    }
    const pickerCandidate = !hadExistingEndpoint
      ? Array.isArray(pickerSource)
        ? parseDateValue(pickerSource[index] ?? pickerSource[0], options)
        : parseDateValue(pickerSource, options)
      : undefined
    // Start an empty range at the picker viewport or same instant, or reuse its existing endpoint.
    let point = pickerCandidate ?? (range ? parseDateValue(values[index ^ 1], options) : undefined) ?? fallback
    if (range && index === 1 && !hadExistingEndpoint) {
      const firstPoint = parseDateValue(values[0], options)
      if (firstPoint && point.valueOf() < firstPoint.valueOf()) {
        point = firstPoint
      }
    }
    if (minimum && point.valueOf() < minimum.valueOf()) {
      point = minimum
    }
    if (maximum && point.valueOf() > maximum.valueOf()) {
      point = maximum
    }
    const candidate = outputDateValue(point.toDate(), options)
    if (!isDateDisabled(candidate, options, index === 1 ? 'end' : 'start')) {
      values[index] = candidate
      changed = true
    }
  }
  if (!changed) {
    return value
  }
  const next = range ? values : values[0]
  return sameDateSelection(next, value, options) ? value : next
}
