import { computed } from 'vue'
import { dateDefaults } from '../../locale/date-text'
import { useI18n } from '../../locale/runtime'

export function usePanelActionsLocale() {
  const { message, t } = useI18n(dateDefaults)
  return {
    orderErrorText: (showTime: boolean) => t(showTime ? 'dateTimeRangeOrderError' : 'dateRangeOrderError', ''),
    nowText: computed(() => message<string>('datePickerNowButtonText')),
    confirmText: computed(() => message<string>('pickerConfirmButtonText')),
  }
}
