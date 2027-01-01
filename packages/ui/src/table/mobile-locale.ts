import { computed } from 'vue'
import { defaultTableScrollable } from '../locale/defaults/common'
import { useI18n as useLocaleI18n } from '../locale/runtime'

const tableDefaults: Record<string, string> = {
  'table.scrollable': defaultTableScrollable,
  'table.selectRow': '选择行 {0}',
  'table.selectAll': '选择全部',
  'table.selectionColumn': '选择',
  'table.resizeColumn': '调整列宽 {0}',
  'table.expandRow': '展开行',
  'table.collapseRow': '收起行',
}

const englishFallbacks: Record<string, string> = {
  'table.scrollable': 'Scrollable table',
  'table.selectRow': 'Select row {0}',
  'table.selectAll': 'Select all',
  'table.selectionColumn': 'Selection',
  'table.resizeColumn': 'Resize column {0}',
  'table.expandRow': 'Expand row',
  'table.collapseRow': 'Collapse row',
}

export function useI18n() {
  const { t: translate } = useLocaleI18n(tableDefaults)
  const t = (key: string, ...args: (string | undefined)[]) =>
    translate(key, englishFallbacks[key] ?? key).replace('{0}', args[0] ?? '')
  return {
    t,
    i18nMessage: computed(() => ({ table: { expandRow: t('table.expandRow'), collapseRow: t('table.collapseRow') } })),
  }
}
