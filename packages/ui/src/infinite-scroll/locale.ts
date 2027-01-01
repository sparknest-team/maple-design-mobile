import { defaultInfiniteErrorText, defaultInfiniteFinishedText, defaultLoadingText } from '../locale/defaults/common'
import { useI18n } from '../locale/runtime'

export type InfiniteScrollLocaleKey = 'loading' | 'error' | 'finished'

const localeKeys: Record<InfiniteScrollLocaleKey, string> = {
  loading: 'infiniteScrollLoadingText',
  error: 'infiniteScrollErrorText',
  finished: 'infiniteScrollFinishedText',
}

const infiniteDefaults: Record<string, string> = {
  infiniteScrollLoadingText: defaultLoadingText,
  infiniteScrollErrorText: defaultInfiniteErrorText,
  infiniteScrollFinishedText: defaultInfiniteFinishedText,
}

export function useInfiniteScrollLocale() {
  const { t } = useI18n(infiniteDefaults)
  return (key: InfiniteScrollLocaleKey) => t(localeKeys[key], '')
}
