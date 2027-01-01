import { computed } from 'vue'
import { defaultBackText } from '../locale/defaults/common'
import { useLocaleMessage } from '../locale/runtime'

export { IconChevronLeft as BackIcon } from '@maple-design/icons-vue'

export function usePageHeaderBackLabel() {
  const resolve = useLocaleMessage()
  return computed(() => String(resolve('common.back', defaultBackText, 'Back')))
}
