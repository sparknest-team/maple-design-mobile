import type { VNode } from 'vue'
import type { TriggerPlacement } from './contract'

export type TriggerStrategy = 'absolute' | 'fixed'
export type TriggerPopupTranslate =
  readonly [number, number] | Partial<Record<TriggerPlacement, readonly [number, number]>>

export interface TriggerReferenceScope {
  bindReference: (attributes?: Record<string, unknown>) => Record<string, unknown>
}

export interface TriggerSlots {
  default?: () => VNode[]
  reference?: (scope: TriggerReferenceScope) => VNode[]
  content?: () => VNode[]
}
