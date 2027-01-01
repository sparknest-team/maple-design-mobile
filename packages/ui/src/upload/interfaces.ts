import type { CSSProperties, InputHTMLAttributes, VNodeChild } from 'vue'

export type UploadStatus = 'ready' | 'reading' | 'uploading' | 'success' | 'error' | 'canceled' | 'removed'

export type UploadListType = 'text' | 'picture' | 'picture-card'

export type UploadTriggerPosition = 'before' | 'after'

export type UploadImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

export type UploadResolveType = 'file' | 'data-url' | 'object-url'

export type UploadCapture = InputHTMLAttributes['capture']

export type UploadRejectedReason =
  'accept' | 'before-add' | 'max-file-size' | 'max-total-size' | 'max-files' | 'before-read' | 'read-error'

export interface UploadFileItem {
  fit?: UploadImageFit
  isImage?: boolean
  uid: string
  name?: string
  size?: number
  type?: string
  file?: File
  url?: string
  /** Video duration in seconds; unknown duration is omitted. */
  duration?: number
  thumbnailUrl?: string
  response?: unknown
  error?: unknown
  status: UploadStatus
  percent: number
}

export interface UploadRejectedFile {
  file: File
  reason: UploadRejectedReason
  message?: string
}

export interface UploadProgressEvent extends ProgressEvent {
  percent: number
}

export interface UploadThumbnailOptions {
  file: File
  fileItem: UploadFileItem
  resolveType: UploadResolveType
}

export type UploadCreateThumbnailUrl = (
  options: UploadThumbnailOptions,
) => string | Promise<string | undefined> | undefined

export type UploadBeforeRead = (file: File) => boolean | File | Promise<boolean | File>

export type UploadBeforeUpload = (file: UploadFileItem) => boolean | File | Blob | Promise<boolean | File | Blob>

export type UploadBeforeRemove = (file: UploadFileItem, fileList: UploadFileItem[]) => boolean | Promise<boolean>

export type UploadRenderFile = (file: UploadFileItem, index: number) => VNodeChild

export interface UploadPublicMethods {
  replace: (file: UploadFileItem, replacement?: File) => Promise<void>
  chooseFile: () => Promise<void>
  submit: (file?: UploadFileItem) => Promise<void>
  abort: (file?: UploadFileItem) => void
  retry: (file: UploadFileItem) => Promise<void>
  remove: (file: UploadFileItem) => Promise<void>
  reset: () => void
  clearSuccess: () => void
  clearError: () => void
  getFiles: (status?: UploadStatus) => UploadFileItem[]
}

export interface UploadTriggerSlotProps {
  chooseFile: () => Promise<void>
  dragOver: boolean
  disabled: boolean
  describedBy: string | undefined
}

export interface UploadItemSlotProps {
  file: UploadFileItem
  index: number
  remove: () => Promise<void>
  retry: () => Promise<void>
  abort: () => void
  replace: () => Promise<void>
}

export interface UploadStyleProps {
  class?: string
  style?: string | CSSProperties
}

export type UploadIsImage = boolean | ((file: UploadFileItem) => boolean)

export type UploadUrlAction = 'thumbnail' | 'preview' | 'download'

export interface UploadResolveUrlContext {
  action: UploadUrlAction
}

export type UploadResolveUrl = (
  file: UploadFileItem,
  context: UploadResolveUrlContext,
) => string | undefined | Promise<string | undefined>

export interface UploadActionUrlContext {
  url: string | undefined
}

export type UploadBeforePreview = (
  file: UploadFileItem,
  context: UploadActionUrlContext,
) => boolean | void | Promise<boolean | void>

export type UploadBeforeDownload = (
  file: UploadFileItem,
  context: UploadActionUrlContext,
) => boolean | void | Promise<boolean | void>

export interface UploadPreviewEvent {
  readonly defaultPrevented: boolean
  readonly url?: string
  preventDefault: () => void
  originalEvent?: MouseEvent
}

export interface UploadEmits {
  'update:modelValue': [files: UploadFileItem[] | null]
  read: [file: UploadFileItem]
  change: [files: UploadFileItem[] | null, file?: UploadFileItem]
  rejected: [files: UploadRejectedFile[]]
  exceed: [files: File[], fileList: UploadFileItem[]]
  progress: [file: UploadFileItem, event?: ProgressEvent]
  success: [file: UploadFileItem]
  error: [file: UploadFileItem]
  replace: [file: UploadFileItem, previous: UploadFileItem]
  remove: [file: UploadFileItem]
  preview: [file: UploadFileItem, event: UploadPreviewEvent]
  download: [file: UploadFileItem, context: UploadActionUrlContext]
}

export interface UploadSlots {
  read?: (scope: { value: UploadFileItem[] | null; text: string }) => VNodeChild
  trigger?: (scope: UploadTriggerSlotProps) => VNodeChild
  item?: (scope: UploadItemSlotProps) => VNodeChild
  'remove-button'?: (scope: UploadItemSlotProps) => VNodeChild
}

export interface UploadExpose extends UploadPublicMethods {
  closePreview: () => void
  preview: (file: UploadFileItem) => void
}
