import { computed } from 'vue'
import {
  defaultUploadButtonText,
  defaultUploadCancel,
  defaultUploadClose,
  defaultUploadDelete,
  defaultUploadDownload,
  defaultUploadDrag,
  defaultUploadDuration,
  defaultUploadPreview,
  defaultUploadReplace,
  defaultUploadRetry,
} from '../locale/defaults/upload'
import { useI18n } from '../locale/runtime'

const uploadDefaults: Record<string, string> = {
  'upload.replace': defaultUploadReplace,
  'upload.duration': defaultUploadDuration,
  'upload.buttonText': defaultUploadButtonText,
  'upload.drag': defaultUploadDrag,
  'upload.preview': defaultUploadPreview,
  'upload.download': defaultUploadDownload,
  'upload.cancel': defaultUploadCancel,
  'upload.retry': defaultUploadRetry,
  'upload.delete': defaultUploadDelete,
  'upload.close': defaultUploadClose,
}

export function useUploadLocale() {
  const { t } = useI18n(uploadDefaults)
  return computed(() => ({
    replace: t('upload.replace'),
    duration: t('upload.duration'),
    upload: t('upload.buttonText'),
    dropFiles: t('upload.drag'),
    preview: t('upload.preview'),
    download: t('upload.download'),
    cancel: t('upload.cancel'),
    retry: t('upload.retry'),
    remove: t('upload.delete'),
    close: t('upload.close'),
  }))
}
