import { computed } from 'vue'
import { defaultCloseText } from '../locale/defaults/common'
import { useLocaleMessage } from '../locale/runtime'

export {
  IconClose,
  IconInfoCircleFill,
  IconCheckboxMarkedCircleFill as IconCheckCircleFill,
  IconWarning as IconExclamationCircleFill,
  IconError as IconCloseCircleFill,
} from '@maple-design/icons-vue'
export const transitionName = 'mp-alert-leave'

export function useAlertLocale() {
  const resolve = useLocaleMessage()
  return computed(() => String(resolve('common.close', defaultCloseText, 'Close')))
}
