import { computed } from 'vue'
import { defaultPeopleSelectCall, defaultPeopleSelectChat } from '../locale/defaults/people-select'
import { useI18n } from '../locale/runtime'

const peopleSelectDefaults: Record<string, string> = {
  'peopleSelect.call': defaultPeopleSelectCall,
  'peopleSelect.chat': defaultPeopleSelectChat,
}

export function usePeopleTexts() {
  const { message } = useI18n(peopleSelectDefaults)
  return {
    call: computed(() => message<string>('peopleSelect.call')),
    chat: computed(() => message<string>('peopleSelect.chat')),
  }
}
