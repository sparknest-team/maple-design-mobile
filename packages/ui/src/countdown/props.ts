import type { ExtractPropTypes } from 'vue'

export type CountdownTimeData = {
  days: number
  hours: number
  minutes: number
  seconds: number
  milliseconds: number
}
export type TimeData = CountdownTimeData

export const countdownProps = {
  /**
   * 倒计时时长（毫秒）
   */
  time: {
    type: [String, Number],
    default: 0,
  },
  /**
   * 展示格式，占位符为 DD / HH / mm / ss / S(SS|SSS)
   */
  format: {
    type: String,
    default: 'HH:mm:ss',
  },
  /**
   * 是否自动开始倒计时
   */
  autoStart: {
    type: Boolean,
    default: true,
  },
}

export type CountdownProps = import('../_utils/public-props').CompatiblePublicProps<typeof countdownProps>

export interface CountdownSlots {
  default?: (scope: CountdownTimeData) => import('vue').VNodeChild
}
export type CountdownEmits = { change: [time: CountdownTimeData]; end: [] }
export type CountdownEvents = CountdownEmits
export interface CountdownExpose {
  start: () => void
  pause: () => void
  reset: () => void
}
