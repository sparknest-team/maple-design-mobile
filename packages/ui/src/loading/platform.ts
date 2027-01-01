import { computed } from 'vue'
import { defaultLoadingText } from '../locale/defaults/common'
import { useLocaleMessage } from '../locale/runtime'

export function useLoadingPlatform() {
  const resolve = useLocaleMessage()
  const customLoading = computed(() => undefined)
  const loadingText = computed(() => String(resolve('loading.text', defaultLoadingText, 'Loading')))
  return { customLoading, loadingText }
}
