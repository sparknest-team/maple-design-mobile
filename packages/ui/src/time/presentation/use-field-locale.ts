import { useI18n } from '../../locale/runtime'
import { temporalDefaults } from '../../locale/temporal-text'

export function useTimeFieldLocale() {
  const { message } = useI18n(temporalDefaults)
  return {
    placeholder: (_range: boolean) => '',
    nextDay: () => message<string>('timeRangeNextDay'),
    title: () => message<string>('pickerTitle'),
    cancel: () => message<string>('pickerCancelButtonText'),
    confirm: () => message<string>('pickerConfirmButtonText'),
  }
}
