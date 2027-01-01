import type { PropType } from 'vue'
import type { ImagePreviewGroupBeforeDownload, ImagePreviewGroupResolveUrl } from './api'
import { imagePreviewProps } from './previewProps'

const {
  src: _src,
  previewedImgProps: _previewedImgProps,
  resolveUrl: _resolveUrl,
  beforeDownload: _beforeDownload,
  ...previewGroupSharedProps
} = imagePreviewProps

void _src
void _previewedImgProps
void _resolveUrl
void _beforeDownload

export const imagePreviewGroupProps = {
  ...previewGroupSharedProps,
  images: Array as PropType<string[]>,
  modelValue: { type: Number, default: undefined },
  defaultValue: { type: Number, default: 0 },
  loop: { type: Boolean, default: false },
  resolveUrl: Function as PropType<ImagePreviewGroupResolveUrl>,
  beforeDownload: Function as PropType<ImagePreviewGroupBeforeDownload>,
}
