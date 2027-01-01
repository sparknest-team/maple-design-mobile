import { computed, defineComponent, h } from 'vue'
import { IconCloseCircleFill as PreviewCloseIcon } from '@maple-design/icons-vue'
import {
  defaultImageImagePreview,
  defaultImageImagePreviewClose,
  defaultImageImagePreviewDownload,
  defaultImageImagePreviewFullScreen,
  defaultImageImagePreviewNext,
  defaultImageImagePreviewOriginalSize,
  defaultImageImagePreviewPrev,
  defaultImageImagePreviewRotateLeft,
  defaultImageImagePreviewRotateRight,
  defaultImageImagePreviewZoomIn,
  defaultImageImagePreviewZoomOut,
} from '../locale/defaults/image'
import { useI18n } from '../locale/runtime'
import { createNamespace } from '../utils/components'
import { toSizeUnit } from '../utils/elements'
import type { ImagePreviewActionName } from './api'

const defaultImageTexts: Record<string, string> = {
  'imagePreview.prev': defaultImageImagePreviewPrev,
  'imagePreview.next': defaultImageImagePreviewNext,
  'imagePreview.fullScreen': defaultImageImagePreviewFullScreen,
  'imagePreview.rotateLeft': defaultImageImagePreviewRotateLeft,
  'imagePreview.rotateRight': defaultImageImagePreviewRotateRight,
  'imagePreview.originalSize': defaultImageImagePreviewOriginalSize,
  'imagePreview.zoomOut': defaultImageImagePreviewZoomOut,
  'imagePreview.zoomIn': defaultImageImagePreviewZoomIn,
  'imagePreview.download': defaultImageImagePreviewDownload,
  'imagePreview.close': defaultImageImagePreviewClose,
  'image.preview': defaultImageImagePreview,
}

function glyph(char: string) {
  return defineComponent({ setup: () => () => h('span', char) })
}

export const ImageErrorIcon = defineComponent({
  setup() {
    return () => h('span', { 'aria-hidden': 'true' }, '×')
  },
})

export const ImageLoadingIcon = glyph('')
export { PreviewCloseIcon, toSizeUnit }
export const IconPrev = glyph('‹')
export const IconNext = glyph('›')
export const IconDownload = glyph('↓')
export const IconFullscreen = glyph('⛶')
export const IconOriginalSize = glyph('1:1')
export const IconRotateLeft = glyph('↶')
export const IconRotateRight = glyph('↷')
export const IconZoomIn = glyph('+')
export const IconZoomOut = glyph('−')

export const DefaultLoader = defineComponent({
  name: 'ImageDefaultLoader',
  setup() {
    const { n } = createNamespace('image')
    return () => h('div', { class: n('loader'), 'aria-hidden': 'true' })
  },
})

export function useActionLabels() {
  const { t } = useI18n(defaultImageTexts)
  return computed<Record<ImagePreviewActionName, string>>(() => ({
    prev: t('imagePreview.prev', 'Previous image'),
    next: t('imagePreview.next', 'Next image'),
    fullScreen: t('imagePreview.fullScreen', 'Fullscreen'),
    rotateLeft: t('imagePreview.rotateLeft', 'Rotate left'),
    rotateRight: t('imagePreview.rotateRight', 'Rotate right'),
    originalSize: t('imagePreview.originalSize', 'Original size'),
    zoomOut: t('imagePreview.zoomOut', 'Zoom out'),
    zoomIn: t('imagePreview.zoomIn', 'Zoom in'),
    download: t('imagePreview.download', 'Download image'),
    close: t('imagePreview.close', 'Close image preview'),
  }))
}

export function useImagePreviewLabel() {
  const { t } = useI18n(defaultImageTexts)
  return computed(() => t('image.preview', 'Preview image'))
}
