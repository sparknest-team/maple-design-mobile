import { computed } from 'vue'
import { fieldDefaults } from '../_components/field-presentation/default-texts'
import { defaultFieldCommonClear } from '../locale/defaults/field'
import { useI18n, useLocaleMessage } from '../locale/runtime'

// Field controls use the application's global / LocaleProvider locale.
export function useFieldLocale() {
  const { t } = useI18n(fieldDefaults)
  return { t: (key: string): string => t(key) }
}

export function useFieldClearLabel() {
  const resolve = useLocaleMessage()
  return computed(() => String(resolve('common.clear', defaultFieldCommonClear, 'common.clear')))
}
