import type { VNode } from 'vue'
import type { TriggerPlacement } from './contract'

export type TriggerStrategy = 'absolute' | 'fixed'
export type TriggerPopupTranslate =
  readonly [number, number] | Partial<Record<TriggerPlacement, readonly [number, number]>>

export interface TriggerReferenceSlotProps {
  bindReference: (attributes?: Record<string, unknown>) => Record<string, unknown>
}
export type TriggerReferenceScope = TriggerReferenceSlotProps

export interface TriggerSlots {
  default?: () => VNode[]
  reference?: (scope: TriggerReferenceSlotProps) => VNode[]
  content?: () => VNode[]
}
