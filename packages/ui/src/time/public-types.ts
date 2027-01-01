import type { VNodeChild } from 'vue'
import type { TimeValue } from './time-value'

/** Normal selections are strings. Explicit clear overrides retain their configured shape. */
export type TimeModelValue = TimeValue | null | undefined
export type TimeRangeModelValue = TimeValue[] | null | undefined
export interface TimeEmits {
  'update:modelValue': [value: TimeModelValue]
  'update:open': [open: boolean]
  change: [value: TimeModelValue, date: Date | undefined]
  select: [value: string | undefined, date: Date | undefined]
  clear: []
  click: [event: Event]
  focus: []
  blur: []
  'open-change': [open: boolean]
}
export interface TimeRangeEmits {
  'update:modelValue': [value: TimeRangeModelValue]
  'update:open': [open: boolean]
  change: [value: TimeRangeModelValue, dates: Array<Date | undefined> | undefined]
  select: [value: Array<string | undefined> | undefined, dates: Array<Date | undefined> | undefined]
  clear: []
  click: [event: Event]
  focus: []
  blur: []
  'open-change': [open: boolean]
}
export interface TimeReadSlotProps {
  value: TimeModelValue
  text: string
}
export type TimeReadScope = TimeReadSlotProps
export interface TimeRangeReadSlotProps {
  value: TimeRangeModelValue
  text: string
}
export type TimeRangeReadScope = TimeRangeReadSlotProps
export interface TimeActionsSlotProps {
  confirm: () => boolean
  canConfirm: boolean
  value: TimeModelValue
}
export type TimeActionsScope = TimeActionsSlotProps
export interface TimeRangeActionsSlotProps {
  confirm: () => boolean
  canConfirm: boolean
  value: TimeRangeModelValue
}
export type TimeRangeActionsScope = TimeRangeActionsSlotProps
export interface TimeSuffixIconSlotProps {
  focus: boolean
  popupOpen: boolean
}
export type TimeSuffixIconScope = TimeSuffixIconSlotProps
/** Shared field slots; actions/extra operate on the panel draft, with mode-specific forwarding. */
export interface TimeSlots {
  extra?: () => VNodeChild
  actions?: (scope: TimeActionsSlotProps) => VNodeChild
  prefix?: () => VNodeChild
  selected?: () => VNodeChild
  suffix?: () => VNodeChild
  'suffix-icon'?: (scope: TimeSuffixIconSlotProps) => VNodeChild
  'clear-icon'?: (scope: { clear: (event?: Event) => void }) => VNodeChild
  read?: (scope: TimeReadSlotProps) => VNodeChild
}
export interface TimeRangeSlots extends Omit<TimeSlots, 'read' | 'actions'> {
  actions?: (scope: TimeRangeActionsSlotProps) => VNodeChild
  separator?: () => VNodeChild
  read?: (scope: TimeRangeReadSlotProps) => VNodeChild
}
export interface TimeExpose {
  focus: (index?: number) => void
  blur: () => void
}
export type TimeRangeExpose = TimeExpose
