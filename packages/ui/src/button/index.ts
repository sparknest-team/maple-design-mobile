import { withInstall } from '../utils/components'
import _Button from './base'
import ButtonGroup from './ButtonGroup.vue'
import { buttonGroupProps, buttonGroupShapes } from './group-props'
import { buttonProps, buttonShapes, buttonVariants } from './props'

const Button: import('../utils/components').ComponentWithInstall<typeof _Button & { Group: typeof ButtonGroup }> =
  withInstall(
    _Button,
    Object.assign(_Button, {
      Group: ButtonGroup,
    }),
    { components: [_Button, ButtonGroup] },
  )

export { buttonProps, buttonGroupProps, buttonShapes, buttonGroupShapes, buttonVariants, Button, ButtonGroup }
export { componentSizes, controlShapes, semanticStatuses } from '../utils/constants'
export type { ComponentSize, ControlShape, SemanticStatus } from '../utils/constants'
export type { ButtonProps, ButtonShape, ButtonVariant, ButtonLoadingMode } from './props'
export type { ButtonGroupProps, ButtonGroupShape } from './group-props'

export type ButtonInstance = InstanceType<typeof _Button>
export type ButtonGroupInstance = InstanceType<typeof ButtonGroup>
export const _ButtonComponent: typeof Button = Button
export const _ButtonGroupComponent: typeof ButtonGroup = ButtonGroup

export default Button
