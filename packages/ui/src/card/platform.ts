import { computed } from 'vue'
import { defaultCloseText } from '../locale/defaults/common'
import { useLocaleMessage } from '../locale/runtime'
import type { CardSize } from './props'

export function useCardSize(size: () => CardSize | undefined) {
  return computed<CardSize>(() => size() ?? 'md')
}

export function useCardCloseLabel() {
  const resolve = useLocaleMessage()
  return computed(() => String(resolve('common.close', defaultCloseText, 'Close')))
}
