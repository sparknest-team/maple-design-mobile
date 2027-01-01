import { useI18n } from '../../locale/runtime'

export function useDateLocale() {
  return useI18n().language
}
