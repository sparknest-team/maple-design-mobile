import { computed, type VNode } from 'vue'
import { IconEmpty as DefaultEmptyIcon } from '@maple-design/icons-vue'
import { defaultEmptyDescription } from '../locale/defaults/common'
import { useLocaleMessage } from '../locale/runtime'

export { DefaultEmptyIcon }

export function useDefaultDescription() {
  const resolve = useLocaleMessage()
  return computed(() => resolve('emptyDescription', defaultEmptyDescription))
}

// Maple renders its local empty state; global empty slots belong to Cedar's ConfigProvider.
export const ConfigEmptyNodes = undefined
export function useConfigEmpty(_props: { imageUrl?: string; description?: string }): VNode[] | null {
  return null
}
