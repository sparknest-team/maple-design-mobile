import { computed } from 'vue'
import {
  defaultPaginationItem,
  defaultPaginationJump,
  defaultPaginationNavigation,
  defaultPaginationNext,
  defaultPaginationPage,
  defaultPaginationPrevious,
  defaultPaginationTotal,
} from '../locale/defaults/pagination'
import { useI18n } from '../locale/runtime'

export { IconChevronLeft as IconPrevious, IconChevronRight as IconNext, IconMore } from '@maple-design/icons-vue'

const paginationDefaults: Record<string, string> = {
  paginationItem: defaultPaginationItem,
  paginationPage: defaultPaginationPage,
  paginationNavigation: defaultPaginationNavigation,
  paginationPrevious: defaultPaginationPrevious,
  paginationNext: defaultPaginationNext,
  paginationJump: defaultPaginationJump,
  paginationTotal: defaultPaginationTotal,
}

export function usePaginationLocale() {
  const { message } = useI18n(paginationDefaults)
  const localize = (key: string) => message<string>(key)
  const translate = (key: string) => String(localize(key))
  return computed(() => ({
    navigation: String(localize('paginationNavigation') ?? 'Pagination'),
    previous: String(localize('paginationPrevious') ?? 'Previous page'),
    next: String(localize('paginationNext') ?? 'Next page'),
    goto: translate('paginationJump'),
    perPage: `${translate('paginationItem')} / ${translate('paginationPage')}`,
    total: (n: number) => translate('paginationTotal').replace('{0}', String(n)),
    count: (n: number) => `${n} ${translate('paginationItem')} / ${translate('paginationPage')}`,
    page: (n: number) => `${translate('paginationJump')} ${n}`,
  }))
}
