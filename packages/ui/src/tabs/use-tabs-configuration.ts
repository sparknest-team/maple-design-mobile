import { computed, type ComputedRef } from 'vue'
import { defaultTabsAdd, defaultTabsClose, defaultTabsNext, defaultTabsPrevious } from '../locale/defaults/misc'
import { useI18n } from '../locale/runtime'
import type { ComponentSize } from '../utils/constants'

const tabsDefaults: Record<string, string> = {
  'tabs.close': defaultTabsClose,
  'tabs.add': defaultTabsAdd,
  'tabs.previous': defaultTabsPrevious,
  'tabs.next': defaultTabsNext,
}

// Maple has no global size/RTL provider. Explicit size/default setters and DOM dir remain supported.
export function useTabsConfiguration(size: ComputedRef<ComponentSize | undefined>) {
  return { size: computed(() => size.value ?? 'md') }
}

export function useTabsLocale() {
  const { t } = useI18n(tabsDefaults)
  return computed(() => ({
    close: t('tabs.close', 'Close'),
    add: t('tabs.add', 'Add tab'),
    previous: t('tabs.previous', 'Previous tabs'),
    next: t('tabs.next', 'Next tabs'),
  }))
}
