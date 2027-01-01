import { computed } from 'vue'
import { defaultSearchCancel, defaultSearchHistory, defaultSearchSearch } from '../locale/defaults/search'
import { useI18n } from '../locale/runtime'

const searchDefaults: Record<string, string> = {
  'search.search': defaultSearchSearch,
  'search.cancel': defaultSearchCancel,
  'search.history': defaultSearchHistory,
}

/** Read the nearest LocaleProvider or global Locale; no component-local dictionary. */
export function useSearchLocale() {
  const { t } = useI18n(searchDefaults)
  return {
    searchText: computed(() => t('search.search', 'Search')),
    cancelText: computed(() => t('search.cancel', 'Cancel')),
    historyText: computed(() => t('search.history', 'Search history')),
  }
}
