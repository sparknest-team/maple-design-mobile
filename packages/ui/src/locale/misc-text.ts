import { defaultCloseText, defaultDialogCancel } from './defaults/common'
import {
  defaultActionSheetTitle,
  defaultCascaderDone,
  defaultFabActions,
  defaultKeyboardDelete,
  defaultKeyboardDone,
  defaultKeyboardLabel,
  defaultTabsAdd,
  defaultTabsClose,
  defaultTabsNext,
  defaultTabsPrevious,
} from './defaults/misc'
import { defaultLocaleReady, t } from './state'

export const miscDefaults: Record<string, string> = {
  'fab.actions': defaultFabActions,
  'tabs.close': defaultTabsClose,
  'tabs.add': defaultTabsAdd,
  'tabs.previous': defaultTabsPrevious,
  'tabs.next': defaultTabsNext,
  actionSheetTitle: defaultActionSheetTitle,
  cascaderPickerDoneButtonText: defaultCascaderDone,
  'common.close': defaultCloseText,
  'numberKeyboard.label': defaultKeyboardLabel,
  'numberKeyboard.delete': defaultKeyboardDelete,
  'numberKeyboard.done': defaultKeyboardDone,
  dialogCancelButtonText: defaultDialogCancel,
}

export function miscText(key: string): ReturnType<typeof t> {
  const value = t(key)
  return defaultLocaleReady.value
    ? value
    : (value ?? (Object.prototype.hasOwnProperty.call(miscDefaults, key) ? miscDefaults[key] : undefined))
}
