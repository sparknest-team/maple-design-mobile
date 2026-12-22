import type { Dayjs } from 'dayjs'
import type { DateFormatMode } from './date-format'

export interface CalendarGridLayout {
  name: DateFormatMode
  title: string
  rows: number
  columns: number
  moves: readonly number[]
  cell: (index: number) => Dayjs
  inView: (index: number) => boolean
}

const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

export function daysInCivilMonth(year: number, month0: number): number {
  return month0 === 1 && isLeapYear(year) ? 29 : MONTH_DAYS[month0]!
}

export function getMonthRowCount(month: Dayjs, weekStartsOn: number): number {
  const lead = (month.day() - weekStartsOn + 7) % 7
  return Math.ceil((lead + month.daysInMonth()) / 7)
}

export function buildMonthHeightOffsets(
  base: Dayjs,
  total: number,
  weekStartsOn: number,
  overhead: number,
  rowHeight: number,
): Float64Array {
  const offsets = new Float64Array(total + 1)
  let year = base.year()
  let month0 = base.month()
  let firstWeekday = base.day()
  let acc = 0
  for (let i = 0; i < total; i++) {
    offsets[i] = acc
    const days = daysInCivilMonth(year, month0)
    const lead = (firstWeekday - weekStartsOn + 7) % 7
    const rows = Math.ceil((lead + days) / 7)
    acc += overhead + rows * rowHeight
    firstWeekday = (firstWeekday + days) % 7
    month0++
    if (month0 === 12) {
      month0 = 0
      year++
    }
  }
  offsets[total] = acc
  return offsets
}

export function findMonthOffsetIndex(offsets: ArrayLike<number>, scrollTop: number): number {
  const total = offsets.length - 1
  if (total <= 0 || scrollTop <= 0) {
    return 0
  }
  if (scrollTop >= offsets[total - 1]!) {
    return total - 1
  }
  let low = 0
  let high = total - 1
  while (low < high) {
    const mid = (low + high + 1) >>> 1
    if (offsets[mid]! <= scrollTop) {
      low = mid
    } else {
      high = mid - 1
    }
  }
  return low
}

export function calendarPeriodStart(point: Dayjs, type?: DateFormatMode, weekStart = 0): Dayjs {
  if (type === 'week') {
    return point.subtract((point.day() - weekStart + 7) % 7, 'day')
  }
  if (type === 'year' || type === 'month' || type === 'quarter') {
    return point.startOf(type)
  }
  return point
}

export function calendarGridLayout(
  month: Dayjs,
  type: DateFormatMode | undefined,
  weekStart: number,
): CalendarGridLayout {
  const start = month.subtract((month.day() - weekStart + 7) % 7, 'day')
  const cell = (index: number) => start.add(index, 'day')
  return {
    name: type === 'week' ? 'week' : 'date',
    title: month.format('YYYY-MM'),
    rows: 6,
    columns: 7,
    moves: [-12, -1, 0, 1, 12],
    cell,
    inView: (index: number) => cell(index).month() === month.month(),
  }
}
