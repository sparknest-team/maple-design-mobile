import { computed } from 'vue'
import { useI18n } from '../../locale/runtime'
import { fieldDefaults } from './default-texts'

export function useFieldTexts() {
  const { message } = useI18n(fieldDefaults)
  return {
    input: computed(() => message<string>('fieldPresentation.input')),
    select: computed(() => message<string>('pickerTitle')),
    edit: computed(() => message<string>('fieldPresentation.edit')),
    close: computed(() => message<string>('fieldPresentation.close')),
    search: computed(() => message<string>('fieldPresentation.search')),
    clear: computed(() => message<string>('common.clear')),
    selectionCount: computed(() => message<string>('fieldPresentation.selectionCount')),
    selectionRemove: computed(() => message<string>('fieldPresentation.selectionRemove')),
    selectionBack: computed(() => message<string>('fieldPresentation.selectionBack')),
    selectionEmpty: computed(() => message<string>('fieldPresentation.selectionEmpty')),
    selected: computed(() => message<string>('fieldPresentation.selected')),
    limit: computed(() => message<string>('fieldPresentation.limit')),
  }
}
