import type { PropType } from 'vue'
import { fieldPresentationProps } from '../_components/field-presentation/props'
import type { BeforeHookDone } from '../_hooks/use-action-guard'
import type { CompatiblePublicProps as ExtractPublicPropTypes } from '../_utils/public-props'
import {
  controlShapes,
  semanticStatuses,
  type ComponentSize,
  type ControlShape,
  type SemanticStatus,
} from '../utils/constants'
import { emptyValueProp } from '../utils/empty-value'

export const switchVariants = ['default', 'outline', 'tonal', 'line'] as const
export const switchShapes = controlShapes
export const switchSizes = ['sm', 'md', 'lg'] as const
export type SwitchVariant = (typeof switchVariants)[number]
export type SwitchShape = ControlShape
export type SwitchSize = Extract<ComponentSize, (typeof switchSizes)[number]>
export type SwitchValue = string | number | boolean
export type SwitchBeforeChange = (
  payload: { value: SwitchValue; previousValue: SwitchValue | null },
  done: BeforeHookDone,
  context: { signal: AbortSignal; event?: Event },
) => boolean | void | Promise<boolean | void>

export const switchProps = {
  ...fieldPresentationProps,
  emptyValue: emptyValueProp<SwitchValue>(),
  /** 受控值；省略时使用内部状态 */
  modelValue: { type: [String, Number, Boolean] as PropType<SwitchValue | null>, default: undefined },
  /** 非受控初始值，仅创建时读取；省略时使用 uncheckedValue */
  defaultValue: { type: [String, Number, Boolean] as PropType<SwitchValue>, default: undefined },
  /** 禁用交互，或继承表单禁用 */
  disabled: { type: Boolean, default: undefined },
  /** 只读，仍可聚焦 */
  readonly: { type: Boolean, default: undefined },
  /** 加载中，禁止切换 */
  loading: Boolean,
  /** 轨道材质与结构变体 */
  variant: {
    type: String as PropType<SwitchVariant>,
    default: 'default',
    validator: (v: SwitchVariant) => switchVariants.includes(v),
  },
  /** 几何圆角形状，默认跟随主题 Token */
  shape: {
    type: String as PropType<SwitchShape>,
    default: 'default',
    validator: (v: SwitchShape) => switchShapes.includes(v),
  },
  /** 仅实现 sm/md/lg，省略时采用平台配置或 md */
  size: { type: String as PropType<SwitchSize>, validator: (v: SwitchSize) => switchSizes.includes(v) },
  /** 语义色彩状态；省略保持默认外观 */
  status: {
    type: String as PropType<SemanticStatus>,
    validator: (v: SemanticStatus) => semanticStatuses.includes(v),
  },
  /** 选中值 */
  checkedValue: { type: [String, Number, Boolean] as PropType<SwitchValue>, default: true },
  /** 未选中值 */
  uncheckedValue: { type: [String, Number, Boolean] as PropType<SwitchValue>, default: false },
  /** 选中轨道颜色 */
  checkedColor: String,
  /** 未选中轨道颜色 */
  uncheckedColor: String,
  /** 加载图标颜色 */
  loadingColor: String,
  /** 拦截切换；false 或拒绝 Promise 取消 */
  beforeChange: Function as PropType<SwitchBeforeChange>,
  /** 选中文案（line 与 sm 不展示） */
  checkedText: String,
  /** 未选中文案（line 与 sm 不展示） */
  uncheckedText: String,
  /** 点击波纹 */
  ripple: { type: Boolean, default: true },
  /** 滑块阴影等级 0～24；true 为 2，false 为无 */
  handleElevation: { type: [Boolean, Number], default: true },
}
export const props = switchProps
export type SwitchProps = ExtractPublicPropTypes<typeof switchProps>
