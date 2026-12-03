import type { CSSProperties, PropType } from 'vue'
import { popupContainerProp } from '../utils/popup-container'
import {
  messagePositions,
  messageStatuses,
  messageVariants,
  type MessageContent,
  type MessagePosition,
  type MessageStatus,
  type MessageVariant,
} from './types'

export const messageProps = {
  /** 视觉强调层级，与语义状态独立 */
  variant: {
    type: String as PropType<MessageVariant>,
    default: 'default',
    validator: (value: MessageVariant) => messageVariants.includes(value),
  },
  status: {
    type: String as PropType<MessageStatus>,
    default: 'default',
    validator: (value: MessageStatus) => messageStatuses.includes(value),
  },
  /** 消息自身在可视区域中的 top/center/bottom 区域，默认 top；不相对触发元素定位 */
  position: {
    type: String as PropType<MessagePosition>,
    default: 'top',
    validator: (value: MessagePosition) => messagePositions.includes(value),
  },
  content: [String, Number, Boolean, Object, Array, Function] as PropType<MessageContent>,
  icon: [String, Number, Boolean, Object, Array, Function] as PropType<MessageContent>,
  action: [String, Number, Boolean, Object, Array, Function] as PropType<MessageContent>,
  duration: { type: Number, default: 3000, validator: (value: number) => Number.isFinite(value) && value >= 0 },
  open: Boolean,
  loading: Boolean,
  overlay: Boolean,
  overlayClass: String,
  overlayStyle: Object as PropType<CSSProperties>,
  showIcon: { type: Boolean, default: true },
  closable: Boolean,
  pauseOnHover: Boolean,
  resetOnUpdate: Boolean,
  closeButtonAriaLabel: { type: String, default: 'Close message' },
  popupContainer: popupContainerProp,
}

export type MessageProps = import('../_utils/public-props').CompatiblePublicProps<typeof messageProps>
