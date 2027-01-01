import { FieldString } from '../_utils/types'
import type { TagProps } from '../tag/props'

export interface InputTagData {
  /**
   * @zh 标签值
   * @en Tag value
   */
  value?: string | number
  /**
   * @zh 标签内容
   * @en Tag content
   */
  label?: string
  /**
   * @zh 是否可关闭
   * @en Whether to close
   */
  closable?: boolean
  /**
   * @zh 标签属性
   * @en Tag props
   */
  tagProps?: TagProps

  [other: string]: any
}

export type TagData = InputTagData

export type InputTagFieldNames = FieldString<InputTagData>

/** Candidate values accepted by the tag model, optionally organized into groups. */
export type InputTagOption = string | number | (InputTagData & { disabled?: boolean }) | InputTagOptionGroup
export interface InputTagOptionGroup {
  isGroup: true
  label: string
  options: InputTagOption[]
}

export interface TagDataInfo extends TagData {
  raw: Record<string, unknown>
  value: string | number
  label: string
  closable: boolean
}

export type InputTagItem = string | number | InputTagData
export type InputTagValue = InputTagItem | InputTagItem[] | null
export type InputTagEmits = {
  [Event in keyof typeof import('./emits').inputTagEmits]: Parameters<(typeof import('./emits').inputTagEmits)[Event]>
}
export interface InputTagSlots {
  prefix?: () => import('vue').VNodeChild
  suffix?: () => import('vue').VNodeChild
  label?: (scope: { data: InputTagData }) => import('vue').VNodeChild
  'clear-icon'?: (scope: { clear(event?: Event): void }) => import('vue').VNodeChild
  read?: (scope: { value: InputTagValue; text: string }) => import('vue').VNodeChild
}
export interface InputTagExpose {
  inputRef: HTMLInputElement | undefined
  focus(): void
  blur(): void
}
