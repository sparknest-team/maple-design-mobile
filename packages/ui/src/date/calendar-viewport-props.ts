import type { PropType } from 'vue'

export type DateInteractiveMode = 'scroll' | 'page' | 'line' | 'picker'
export type CalendarViewportMode = Exclude<DateInteractiveMode, 'picker'>
export const calendarViewportProps = {
  interactiveMode: { type: String as PropType<DateInteractiveMode>, default: 'scroll' as const },
  useVirtualScroll: { type: Boolean, default: true },
}
