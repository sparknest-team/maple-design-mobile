import type { PropType } from 'vue'
import { surfaceVariants, type SurfaceVariant } from '../utils/surface-variants'

export const noticeBarVariants = surfaceVariants
export type NoticeBarVariant = SurfaceVariant
export const noticeBarStatuses = ['info', 'success', 'warning', 'danger'] as const
export type NoticeBarStatus = (typeof noticeBarStatuses)[number]

export const props = {
  text: String,
  color: String,
  background: String,
  icon: {
    type: String,
    default: 'info-circle',
  },
  status: {
    type: String as PropType<NoticeBarStatus>,
    default: 'warning',
    validator: (value: NoticeBarStatus) => noticeBarStatuses.includes(value),
  },
  variant: {
    type: String as PropType<NoticeBarVariant>,
    default: 'tonal',
    validator: (value: NoticeBarVariant) => surfaceVariants.includes(value),
  },
  closable: {
    type: Boolean,
    default: false,
  },
  scrollable: {
    type: Boolean,
    default: false,
  },
  paused: {
    type: Boolean,
    default: false,
  },
  speed: {
    type: [Number, String],
    default: 50,
  },
  delay: {
    type: [Number, String],
    default: 1,
  },
}
