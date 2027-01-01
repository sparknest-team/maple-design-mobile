import type { AsyncDataContext } from '@maple-design/use-vue'

/** Application-mapped data; no transport or personnel SDK is imported by the UI. */
export interface PeopleSelectOption {
  value: string
  label: string
  avatar?: string
  mobile?: string
  disabled?: boolean
}
/** Single identity, ordered multiple identities, or an explicitly empty value. */
export type PeopleSelectValue = string | string[] | null

export type PeopleSelectOptionsLoader = (
  query: string,
  context: AsyncDataContext,
) => readonly PeopleSelectOption[] | Promise<readonly PeopleSelectOption[]>
export type PeopleSelectFallbackOption = boolean | ((value: string) => PeopleSelectOption)
export interface PeopleSelectActionSlotProps {
  person: PeopleSelectOption
  disabled: boolean
}
export type PeopleSelectActionScope = PeopleSelectActionSlotProps
/** Generic application-rendered read actions; the UI does not know any business action. */
export type PeopleSelectRenderActions = (scope: PeopleSelectActionSlotProps) => import('vue').VNodeChild

export type PeopleSelectAction = (person: PeopleSelectOption) => void | Promise<unknown>

export interface PeopleSelectExpose {
  refresh(): Promise<void>
  focus(): void
  blur(): void
}

/** Shared read scope across component reading and field reading presentations. */
export interface PeopleSelectReadSlotProps {
  value: PeopleSelectValue
  /** All resolved people in multiple mode; person remains the first person. */
  people?: readonly PeopleSelectOption[]
  text: string
  person: PeopleSelectOption
}
export type PeopleSelectReadScope = PeopleSelectReadSlotProps
export type PeopleSelectEmits = {
  [Event in keyof typeof import('./emits').peopleSelectEmits]: Parameters<
    (typeof import('./emits').peopleSelectEmits)[Event]
  >
}
export interface PeopleSelectSlots extends Omit<import('../select/types').SelectSlots, 'read' | 'option' | 'label'> {
  read?(scope: PeopleSelectReadSlotProps): import('vue').VNodeChild
  actions?(scope: PeopleSelectActionSlotProps): import('vue').VNodeChild
  option?(scope: { data: PeopleSelectOption }): import('vue').VNodeChild
  label?(scope: { data: PeopleSelectOption }): import('vue').VNodeChild
}
