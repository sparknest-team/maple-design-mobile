import { computed, inject, provide, ref, watch, type ComputedRef, type InjectionKey, type Ref } from 'vue'
import dayjs from 'dayjs'
import { outputDateValue, parseDateValue } from './date-value'
import type { DatePanelOptions } from './panel-state'
import type { DateShortcut } from './panel-tools-props'
import type { useDateSelection } from './use-date-selection'

/** Evaluate relative ranges at selection time, rather than when the panel first opened. */
export function currentRangeShortcuts(options: DatePanelOptions, now = new Date()): DateShortcut[] {
  const end = dayjs(now).millisecond(0)
  const range = (start: dayjs.Dayjs) => [
    outputDateValue(start.toDate(), options),
    outputDateValue(end.toDate(), options),
  ]
  return [
    { label: '今天', value: range(end.startOf('day')) },
    { label: '最近24小时', value: range(end.subtract(24, 'hour')) },
    {
      label: '本周',
      value: range(end.subtract((end.day() - (options.dayStartOfWeek ?? 0) + 7) % 7, 'day').startOf('day')),
    },
    { label: '最近7天', value: range(end.subtract(7, 'day')) },
    { label: '最近15分钟', value: range(end.subtract(15, 'minute')) },
    { label: '最近30天', value: range(end.subtract(30, 'day')) },
    { label: '最近30分钟', value: range(end.subtract(30, 'minute')) },
    { label: '最近90天', value: range(end.subtract(90, 'day')) },
    { label: '最近1小时', value: range(end.subtract(1, 'hour')) },
    { label: '最近1年', value: range(end.subtract(1, 'year')) },
  ]
}
export const rangeQuickConfirmRequired: InjectionKey<Ref<boolean>> = Symbol('range-quick-confirm-required')

export interface RangeQuickSelection {
  pending: Ref<boolean>
  blocked: ComputedRef<boolean>
  enabled: ComputedRef<boolean>
  open: Ref<boolean>
  items: ComputedRef<DateShortcut[]>
  preview: (item?: DateShortcut) => void
  disabled: (item: DateShortcut) => boolean
  choose: (index: number) => boolean
  toggle: () => void
}
const quickSelectionKey: InjectionKey<RangeQuickSelection> = Symbol('date-range-quick-selection')
export const useRangeQuickPanel = () => inject(quickSelectionKey, undefined)

export function useRangeQuickSelection(
  options: ComputedRef<DatePanelOptions>,
  builtInRange: ComputedRef<boolean>,
  blocked: ComputedRef<boolean>,
  selection: ReturnType<typeof useDateSelection>,
  endPreview: () => void,
  preview: (item?: DateShortcut) => void,
  validShortcut: (value: DatePanelOptions['modelValue']) => boolean,
  onShortcut: (item: DateShortcut, candidate: DatePanelOptions['modelValue']) => void,
) {
  const enabled = computed(() =>
    Boolean(options.value.shortcuts?.length || (builtInRange.value && !options.value.range && options.value.showTime)),
  )
  const open = ref(false)
  watch(enabled, (visible) => {
    if (!visible) {
      open.value = false
      endPreview()
    }
  })
  const pending = inject(rangeQuickConfirmRequired, undefined) ?? ref(false)
  const items = computed(() =>
    options.value.shortcuts?.length ? options.value.shortcuts : currentRangeShortcuts(options.value),
  )
  function value(
    item: DateShortcut,
  ): Date | string | number | (Date | string | number | null | undefined)[] | null | undefined {
    try {
      const source = typeof item.value === 'function' ? item.value() : item.value
      const convert = (part: Date | string | number | null | undefined) => {
        const parsed = parseDateValue(part, { ...options.value, ...(item.format ? { valueFormat: item.format } : {}) })
        return parsed ? outputDateValue(parsed.toDate(), options.value) : undefined
      }
      return Array.isArray(source) ? source.map(convert) : convert(source)
    } catch {
      return undefined
    }
  }
  const valid = (candidate: DatePanelOptions['modelValue']) => validShortcut(candidate) && selection.valid(candidate)
  const disabled = (item: DateShortcut) => Boolean(blocked.value || item.disabled || !valid(value(item)))
  function choose(index: number) {
    const item = options.value.shortcuts?.length
      ? options.value.shortcuts[index]
      : currentRangeShortcuts(options.value)[index]
    if (!item || blocked.value || item.disabled) {
      return false
    }
    const candidate = value(item)
    if (!valid(candidate)) {
      return false
    }
    endPreview()
    const previousPending = pending.value
    pending.value = true
    if (!selection.select(candidate, false)) {
      pending.value = previousPending
      return false
    }
    open.value = false
    onShortcut(item, candidate)
    return true
  }
  const context = {
    pending,
    blocked,
    enabled,
    open,
    items,
    preview,
    disabled,
    choose,
    toggle: () => {
      if (!blocked.value) {
        endPreview()
        open.value = !open.value
      }
    },
  }
  provide(quickSelectionKey, context)
  return context
}
