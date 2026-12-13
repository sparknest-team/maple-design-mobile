import { fieldPresentationProps } from '../_components/field-presentation/props'
import type { CompatiblePublicProps as ExtractPublicPropTypes } from '../_utils/public-props'
import {
  choiceIconSizeProp,
  choiceOrientationProp,
  choiceSizeProp,
  choiceStatusProp,
} from '../checkbox/choice-appearance-props'
import { choiceOptionsProps, radioGroupValueProps } from '../checkbox/choice-group-props'
import { radioValueProps } from '../checkbox/choice-value-props'
import { emptyValueProp } from '../utils/empty-value'
import { radioVariantProp } from './variant'

export type RadioValue = string | number | boolean
export const radioProps = {
  ...fieldPresentationProps,
  emptyValue: emptyValueProp<string | number | boolean | null>(),
  ...radioValueProps,
  /** 外观，分组设置优先。 */
  variant: radioVariantProp,
  /** 尺寸，分组或表单优先。 */
  size: choiceSizeProp,
  /** 语义色彩状态；未设置时继承分组，省略保持默认外观。 */
  status: choiceStatusProp,
  /** 状态缺省时继承分组/表单。 */
  disabled: { type: Boolean, default: undefined },
  readonly: { type: Boolean, default: undefined },
  error: { type: Boolean, default: undefined },
  /** 实例颜色及图标长度，number 为 px。 */
  checkedColor: String,
  uncheckedColor: String,
  iconSize: choiceIconSizeProp,
  /** 触控水波纹。 */
  ripple: { type: Boolean, default: true },
  /** 原生表单字段名；缺省继承分组。 */
  name: String,
  /** 无障碍名称。 */
  ariaLabel: String,
  /** 内部复合控件隔离分组上下文。 */
  uninjectGroupContext: { type: Boolean, default: false },
}
export const radioGroupProps = {
  ...fieldPresentationProps,
  emptyValue: emptyValueProp<string | number | boolean | null>(),
  ...radioGroupValueProps,
  ...choiceOptionsProps,
  ariaLabel: { type: String, default: '' },
  name: String,
  variant: radioVariantProp,
  size: choiceSizeProp,
  status: choiceStatusProp,
  orientation: choiceOrientationProp,
  /** 是否撑满父容器宽度 */
  block: { type: Boolean, default: false },
  disabled: { type: Boolean, default: undefined },
  readonly: { type: Boolean, default: undefined },
  error: { type: Boolean, default: undefined },
}
export type RadioProps = ExtractPublicPropTypes<typeof radioProps>
export type RadioGroupProps = ExtractPublicPropTypes<typeof radioGroupProps>
export interface RadioMethods {
  select(): void
  focus(options?: FocusOptions): void
  blur(): void
}

export type { RadioEmits, RadioGroupEmits, RadioSlots, RadioGroupSlots } from './types'
