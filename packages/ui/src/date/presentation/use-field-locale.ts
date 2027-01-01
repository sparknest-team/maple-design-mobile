import { dateDefaults } from '../../locale/date-text'
import { useI18n } from '../../locale/runtime'

export function useDateFieldLocale() {
  const { message } = useI18n(dateDefaults)
  return {
    placeholder: (_range: boolean, _type = 'date') => '',
    nextDay: () => message<string>('timeRangeNextDay'),
    title: () => message<string>('pickerTitle'),
    cancel: () => message<string>('pickerCancelButtonText'),
    confirm: () => message<string>('pickerConfirmButtonText'),
  }
}
