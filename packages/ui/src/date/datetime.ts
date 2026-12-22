import { toNumber } from '@maple-design/shared-vue'
import dayjs from 'dayjs'
import type { PickerColumnOption } from '../picker/props'
import { calendarMonthDays, unitSequence } from '../utils/picker-data'
import { padStart } from '../utils/shared'
import { getDefaultValueFormat } from './date-format'
import type { DisabledTime } from './time-constraints'

export function pad(value: number) {
  return padStart(`${value}`, 2, '0')
}

export function dateTimeFormat(useSeconds: boolean) {
  return getDefaultValueFormat('date', true, useSeconds)
}

export function defaultDateTime(useSeconds = false) {
  return dayjs().format(dateTimeFormat(useSeconds))
}

export type WheelDateType = 'year' | 'month' | 'quarter' | 'date'

function parseLooseDayjs(value?: string) {
  if (!value) {
    return dayjs(NaN)
  }
  if (/^\d{4}$/.test(value)) {
    return dayjs(`${value}-01-01`)
  }
  if (/^\d{4}-\d{2}$/.test(value)) {
    return dayjs(`${value}-01`)
  }
  return dayjs(value)
}

export function defaultDate(type: WheelDateType = 'date') {
  const now = dayjs()
  if (type === 'quarter') {
    return `${now.format('YYYY')}-${pad(Math.floor(now.month() / 3) * 3 + 1)}`
  }
  return now.format(getDefaultValueFormat(type))
}

export function resolveYearRange(min?: string, max?: string, extraYears: number[] = []) {
  const nowYear = dayjs().year()
  const extras = extraYears.filter((y) => Number.isFinite(y) && y > 0)
  const parsedMin = min ? parseLooseDayjs(min).year() : NaN
  const parsedMax = max ? parseLooseDayjs(max).year() : NaN
  const minYear = Number.isFinite(parsedMin) ? parsedMin : Math.min(nowYear - 50, ...extras)
  const maxYear = Number.isFinite(parsedMax) ? parsedMax : Math.max(nowYear + 50, ...extras)
  return {
    minYear,
    maxYear: Math.max(minYear, maxYear),
  }
}

export function parseDateParts(value: string, type: WheelDateType) {
  const date = parseLooseDayjs(value)
  const valid = date.isValid() ? date : dayjs()
  if (type === 'year') {
    return [valid.format('YYYY')]
  }
  if (type === 'quarter') {
    return [valid.format('YYYY'), pad(Math.floor(valid.month() / 3) * 3 + 1)]
  }
  if (type === 'month') {
    return [valid.format('YYYY'), valid.format('MM')]
  }
  return [valid.format('YYYY'), valid.format('MM'), valid.format('DD')]
}

export function joinDateParts(values: (string | number)[], type: WheelDateType) {
  const year = `${toNumber(values[0])}`
  if (type === 'year') {
    return year
  }
  if (type === 'quarter') {
    const rawMonth = Math.max(1, Math.min(12, toNumber(values[1] ?? 1)))
    const quarterMonth = pad(Math.floor((rawMonth - 1) / 3) * 3 + 1)
    return `${year}-${quarterMonth}`
  }
  const month = pad(Math.max(1, Math.min(12, toNumber(values[1] ?? 1))))
  if (type === 'month') {
    return `${year}-${month}`
  }
  const maxDay = calendarMonthDays(Number(year), Number(month))
  const day = pad(Math.max(1, Math.min(toNumber(values[2] ?? 1), maxDay)))
  return `${year}-${month}-${day}`
}

export function parseDateTimeParts(value: string, useSeconds: boolean) {
  const date = dayjs(value)
  const valid = date.isValid() ? date : dayjs()
  const parts = [valid.format('YYYY'), valid.format('MM'), valid.format('DD'), valid.format('HH'), valid.format('mm')]
  if (useSeconds) {
    parts.push(valid.format('ss'))
  }
  return parts
}

export function joinDateTimeParts(values: (string | number)[], useSeconds: boolean) {
  const year = `${toNumber(values[0])}`
  const month = pad(toNumber(values[1] ?? 1))
  const maxDay = calendarMonthDays(Number(year), Number(month))
  const day = pad(Math.max(1, Math.min(toNumber(values[2] ?? 1), maxDay)))
  const hour = pad(toNumber(values[3] ?? 0))
  const minute = pad(toNumber(values[4] ?? 0))
  if (useSeconds) {
    return `${year}-${month}-${day} ${hour}:${minute}:${pad(toNumber(values[5] ?? 0))}`
  }
  return `${year}-${month}-${day} ${hour}:${minute}`
}

export function splitDateTimeDisplay(value: string, useSeconds: boolean) {
  const date = dayjs(value)
  const valid = date.isValid() ? date : dayjs()
  return {
    date: valid.format('YYYY-MM-DD'),
    time: valid.format(useSeconds ? 'HH:mm:ss' : 'HH:mm'),
  }
}

export function combineDateAndTime(date: string, time: string, useSeconds: boolean) {
  const parsedDate = dayjs(date)
  const validDate = parsedDate.isValid() ? parsedDate : dayjs()
  const [hour = '0', minute = '0', second = '0'] = time.split(':')
  let next = validDate.hour(toNumber(hour)).minute(toNumber(minute))
  if (useSeconds) {
    next = next.second(toNumber(second))
  } else {
    next = next.second(0)
  }
  return next.format(dateTimeFormat(useSeconds))
}

export function toDateOnlyModel(value: string | string[] | undefined): string | string[] | undefined {
  if (value == null) {
    return value
  }
  if (Array.isArray(value)) {
    return value.map((item) => splitDateTimeDisplay(item, false).date)
  }
  return splitDateTimeDisplay(value, false).date
}

type BuildColumnsOptions = {
  type?: WheelDateType
  showTime?: boolean
  useSeconds?: boolean
  min?: string
  max?: string
  disabledDate?: (val: string) => boolean
  disabledTime?: DisabledTime
  monthLabel?: (month: string) => string
  extraYears?: number[]
  current: string
}

function buildTimeColumns(useSeconds: boolean, disabledTime?: DisabledTime): PickerColumnOption[][] {
  const hours: PickerColumnOption[] = unitSequence(24)
    .map((index) => {
      if (disabledTime?.hours && disabledTime.hours(index)) {
        return null
      }
      const text = pad(index)
      return { text, value: text }
    })
    .filter(Boolean) as PickerColumnOption[]

  const minutes: PickerColumnOption[] = unitSequence(60)
    .map((index) => {
      if (disabledTime?.minutes && disabledTime.minutes(index)) {
        return null
      }
      const text = pad(index)
      return { text, value: text }
    })
    .filter(Boolean) as PickerColumnOption[]

  if (!useSeconds) {
    return [hours, minutes]
  }

  const seconds: PickerColumnOption[] = unitSequence(60)
    .map((index) => {
      if (disabledTime?.seconds && disabledTime.seconds(index)) {
        return null
      }
      const text = pad(index)
      return { text, value: text }
    })
    .filter(Boolean) as PickerColumnOption[]

  return [hours, minutes, seconds]
}

export function buildTimeOnlyColumns(useSeconds: boolean, disabledTime?: DisabledTime) {
  return buildTimeColumns(useSeconds, disabledTime)
}

export function parseTimeParts(time: string, useSeconds: boolean) {
  const [hour = '00', minute = '00', second = '00'] = time.split(':')
  const parts = [pad(toNumber(hour)), pad(toNumber(minute))]
  if (useSeconds) {
    parts.push(pad(toNumber(second)))
  }
  return parts
}

export function joinTimeParts(values: (string | number)[], useSeconds: boolean) {
  const hour = pad(toNumber(values[0] ?? 0))
  const minute = pad(toNumber(values[1] ?? 0))
  if (useSeconds) {
    return `${hour}:${minute}:${pad(toNumber(values[2] ?? 0))}`
  }
  return `${hour}:${minute}`
}

export function buildDateOrDateTimeColumns(options: BuildColumnsOptions): PickerColumnOption[][] {
  const { type = 'date', showTime = false, useSeconds = false, min, max, disabledDate, disabledTime, current } = options

  if (showTime) {
    const parts = parseDateTimeParts(current, useSeconds)
    const year = toNumber(parts[0])
    const month = toNumber(parts[1])
    const { minYear, maxYear } = resolveYearRange(min, max)

    const years: PickerColumnOption[] = []
    for (let y = minYear; y <= maxYear; y++) {
      years.push({ text: `${y}`, value: `${y}` })
    }

    const months: PickerColumnOption[] = Array.from({ length: 12 }, (_, index) => {
      const monthValue = pad(index + 1)
      return { text: monthValue, value: monthValue }
    })

    const daysInMonth = calendarMonthDays(Number(year), Number(month))
    const days: PickerColumnOption[] = Array.from({ length: daysInMonth }, (_, index) => {
      const dayValue = pad(index + 1)
      const dateValue = `${year}-${pad(month)}-${dayValue}`
      if (disabledDate && disabledDate(dateValue)) {
        return null
      }
      if (min && dayjs(dateValue).isBefore(dayjs(min), 'day')) {
        return null
      }
      if (max && dayjs(dateValue).isAfter(dayjs(max), 'day')) {
        return null
      }
      return { text: dayValue, value: dayValue }
    }).filter(Boolean) as PickerColumnOption[]

    return [years, months, days, ...buildTimeColumns(useSeconds, disabledTime)]
  }

  const parts = parseDateParts(current, type)
  const year = toNumber(parts[0])
  const month = toNumber(parts[1] ?? 1)
  const { minYear, maxYear } = resolveYearRange(min, max, [year, ...(options.extraYears ?? [])])
  const minDay = min ? parseLooseDayjs(min) : undefined
  const maxDay = max ? parseLooseDayjs(max) : undefined

  const years: PickerColumnOption[] = []
  for (let y = minYear; y <= maxYear; y++) {
    const text = `${y}`
    if (type === 'year' && disabledDate && disabledDate(text)) {
      continue
    }
    years.push({ text, value: text })
  }

  if (type === 'year') {
    return [years]
  }

  if (type === 'quarter') {
    const quarters: PickerColumnOption[] = [1, 2, 3, 4]
      .map((q) => {
        const qMonth = pad((q - 1) * 3 + 1)
        const dateValue = `${year}-${qMonth}`
        const qStart = dayjs(`${dateValue}-01`)
        const qEnd = qStart.add(3, 'month').subtract(1, 'day')
        if (disabledDate && disabledDate(dateValue)) {
          return null
        }
        if (minDay?.isValid() && qEnd.isBefore(minDay, 'day')) {
          return null
        }
        if (maxDay?.isValid() && qStart.isAfter(maxDay, 'day')) {
          return null
        }
        return { text: `Q${q}`, value: qMonth }
      })
      .filter(Boolean) as PickerColumnOption[]
    return [years, quarters]
  }

  const months: PickerColumnOption[] = Array.from({ length: 12 }, (_, index) => {
    const monthValue = pad(index + 1)
    const dateValue = `${year}-${monthValue}`
    if (disabledDate && type === 'month' && disabledDate(dateValue)) {
      return null
    }
    if (minDay?.isValid() && dayjs(`${dateValue}-01`).isBefore(minDay, 'month')) {
      return null
    }
    if (maxDay?.isValid() && dayjs(`${dateValue}-01`).isAfter(maxDay, 'month')) {
      return null
    }
    const text = type === 'month' && options.monthLabel ? options.monthLabel(monthValue) : monthValue
    return { text, value: monthValue }
  }).filter(Boolean) as PickerColumnOption[]

  if (type === 'month') {
    return [years, months]
  }

  const daysInMonth = calendarMonthDays(Number(year), Number(month))
  const days: PickerColumnOption[] = Array.from({ length: daysInMonth }, (_, index) => {
    const dayValue = pad(index + 1)
    const dateValue = `${year}-${pad(month)}-${dayValue}`
    if (disabledDate && disabledDate(dateValue)) {
      return null
    }
    if (minDay?.isValid() && dayjs(dateValue).isBefore(minDay, 'day')) {
      return null
    }
    if (maxDay?.isValid() && dayjs(dateValue).isAfter(maxDay, 'day')) {
      return null
    }
    return { text: dayValue, value: dayValue }
  }).filter(Boolean) as PickerColumnOption[]

  return [years, months, days]
}

export function alignDatePartsToColumns(
  parts: (string | number)[],
  type: WheelDateType,
  options: Omit<BuildColumnsOptions, 'current' | 'type'>,
): string[] {
  const normalized = parseDateParts(joinDateParts(parts, type), type)
  const columns = buildDateOrDateTimeColumns({
    ...options,
    type,
    showTime: false,
    current: joinDateParts(normalized, type),
  })
  for (let col = 1; col < normalized.length; col++) {
    const available = (columns[col] ?? []).map((opt) => String(opt.value ?? opt.text ?? ''))
    if (available.length > 0 && !available.includes(normalized[col]!)) {
      const targetNum = toNumber(normalized[col])
      const nearest = available.find((val) => toNumber(val) >= targetNum) ?? available[available.length - 1]!
      normalized[col] = nearest
      if (col === 1 && type === 'date') {
        const refreshed = buildDateOrDateTimeColumns({
          ...options,
          type,
          showTime: false,
          current: joinDateParts(normalized, type),
        })
        const dayAvailable = (refreshed[2] ?? []).map((opt) => String(opt.value ?? opt.text ?? ''))
        if (dayAvailable.length > 0 && !dayAvailable.includes(normalized[2]!)) {
          const dayNum = toNumber(normalized[2])
          normalized[2] = dayAvailable.find((val) => toNumber(val) >= dayNum) ?? dayAvailable[dayAvailable.length - 1]!
        }
        break
      }
    }
  }
  return normalized
}
