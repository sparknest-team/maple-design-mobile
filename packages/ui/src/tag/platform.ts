import { computed } from 'vue'
import { defaultCloseText } from '../locale/defaults/common'
import { useLocaleMessage } from '../locale/runtime'
import type { TagProps } from './props'

export { IconClose, IconLoading } from '@maple-design/icons-vue'
export function useTagPlatform(props: Readonly<TagProps>) {
  return { mergedSize: computed(() => props.size ?? 'md') }
}

export function useTagCloseLabel() {
  const resolve = useLocaleMessage()
  return computed(() => String(resolve('common.close', defaultCloseText, 'Close')))
}
