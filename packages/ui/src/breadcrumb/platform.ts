import { computed } from 'vue'
import { defaultBreadcrumbEllipsis, defaultBreadcrumbLabel, defaultMoreActions } from '../locale/defaults/common'
import { useLocaleMessage } from '../locale/runtime'

export { IconMore, IconChevronDown as IconDown } from '@maple-design/icons-vue'

export function useBreadcrumbDropdownLabel() {
  const resolve = useLocaleMessage()
  return computed(() => String(resolve('splitButton.moreActions', defaultMoreActions, 'More actions')))
}

export function useBreadcrumbLabels() {
  const resolve = useLocaleMessage()
  return {
    label: computed(() => String(resolve('breadcrumb.label', defaultBreadcrumbLabel, 'Breadcrumb'))),
    ellipsis: computed(() =>
      String(resolve('breadcrumb.ellipsis', defaultBreadcrumbEllipsis, 'Omitted breadcrumb items')),
    ),
  }
}
