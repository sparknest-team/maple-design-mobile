import type { PropType } from 'vue'
import { fieldPresentationProps } from '../_components/field-presentation/props'
import { semanticStatuses, type SemanticStatus } from '../utils/constants'
import { emptyValueProp } from '../utils/empty-value'
import type {
  UploadBeforeDownload,
  UploadBeforePreview,
  UploadBeforeRead,
  UploadBeforeRemove,
  UploadBeforeUpload,
  UploadCapture,
  UploadCreateThumbnailUrl,
  UploadFileItem,
  UploadImageFit,
  UploadIsImage,
  UploadListType,
  UploadResolveType,
  UploadResolveUrl,
  UploadTriggerPosition,
} from './interfaces'

export const uploadProps = {
  ...fieldPresentationProps,
  emptyValue: emptyValueProp<UploadFileItem[]>(),
  modelValue: Array as PropType<UploadFileItem[] | null>,
  defaultValue: {
    type: Array as PropType<UploadFileItem[]>,
    default: () => [],
  },
  accept: String,
  capture: [String, Boolean] as PropType<UploadCapture>,
  multiple: Boolean,
  /** Enable replacement of a selected file without first removing it. */
  reupload: Boolean,
  directory: Boolean,
  draggable: Boolean,
  disabled: { type: Boolean, default: undefined },
  readonly: { type: Boolean, default: undefined },
  status: {
    type: String as PropType<SemanticStatus>,
    validator: (value: SemanticStatus) => semanticStatuses.includes(value),
  },
  elevation: { type: [Boolean, Number], default: false },
  ripple: { type: Boolean, default: true },
  request: Function as PropType<
    (
      file: UploadFileItem,
      context: {
        signal: AbortSignal
        onProgress: (percent: number, event?: ProgressEvent) => void
      },
    ) => Promise<{ url?: string; thumbnailUrl?: string; [key: string]: unknown } | void>
  >,
  autoUpload: {
    type: Boolean,
    default: true,
  },
  maxFiles: Number,
  maxFileSize: Number,
  maxTotalSize: Number,
  listType: {
    type: String as PropType<UploadListType>,
    default: 'text',
  },
  /** Whether the custom slot supplies its own interactive control on the first render. */
  initialTriggerInteractive: Boolean,
  /** 上传入口在文件列表之前或之后；按 DOM 顺序解释，不因 RTL 改写。 */
  triggerPosition: {
    type: String as PropType<UploadTriggerPosition>,
    default: 'after',
    validator: (value: string) => ['before', 'after'].includes(value),
  },
  imageFit: {
    type: String as PropType<UploadImageFit>,
    default: 'cover',
  },
  showFileList: {
    type: Boolean,
    default: true,
  },
  showUploadButton: {
    type: Boolean,
    default: true,
  },
  showRemoveButton: {
    type: Boolean,
    default: true,
  },
  showRetryButton: {
    type: Boolean,
    default: true,
  },
  showCancelButton: {
    type: Boolean,
    default: true,
  },
  showPreviewButton: {
    type: Boolean,
    default: true,
  },
  showDownloadButton: Boolean,
  resolveType: {
    type: String as PropType<UploadResolveType>,
    default: 'object-url',
  },
  preview: {
    type: Boolean,
    default: true,
  },
  isImage: {
    type: [Boolean, Function] as PropType<UploadIsImage>,
    default: undefined,
  },
  previewProps: Object as PropType<Partial<import('../image/api').ImagePreviewGroupProps>>,
  resolveUrl: Function as PropType<UploadResolveUrl>,
  createThumbnailUrl: Function as PropType<UploadCreateThumbnailUrl>,
  beforeChoose: Function as PropType<(event: Event) => boolean | void | Promise<boolean | void>>,
  beforeAdd: Function as PropType<(files: File[]) => File[] | Promise<File[]>>,
  beforeRead: Function as PropType<UploadBeforeRead>,
  beforeUpload: Function as PropType<UploadBeforeUpload>,
  beforeRemove: Function as PropType<UploadBeforeRemove>,
  beforePreview: Function as PropType<UploadBeforePreview>,
  beforeDownload: Function as PropType<UploadBeforeDownload>,
}

export type UploadProps = import('../_utils/public-props').CompatiblePublicProps<typeof uploadProps>
