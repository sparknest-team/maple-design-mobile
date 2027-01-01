import { withInstall } from '../utils/components'
import { triggerProps } from './props'
import type { TriggerElement, TriggerReference } from './reference'
import TriggerSource from './trigger'

const Trigger = withInstall(TriggerSource)
export interface TriggerInstance {
  isTopLayer(event?: Event): boolean
  allowClose(): void
  focusReference(): void
  getReference(): TriggerElement | undefined
  open(): void
  close(): void
  resize(): void
  setReference(reference?: TriggerReference): void
}
export type { TriggerProps, TriggerReferenceAttrs } from './props'
export type { TriggerEvent, TriggerPlacement } from './contract'
export type { TriggerReference } from './reference'
export type { TriggerPopupTranslate, TriggerSlots, TriggerReferenceSlotProps } from './types'
export { triggerProps }
export const _TriggerComponent: typeof Trigger = Trigger
export default Trigger
