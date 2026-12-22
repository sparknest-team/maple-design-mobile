import type {
  DateEmits,
  DateInteractiveMode,
  DatePickerEmits,
  DatePickerOptions,
  DatePickerProps,
  DatePickerType,
  DateProps,
  DateRangeEmits,
  DateRangePickerEmits,
  DateRangePickerOptions,
  DateRangePickerProps,
  DateRangePickerType,
  DateRangeProps,
  DateShortcut,
  DateWeekStart,
} from '@maple-design/ui-vue'
import { DatePicker } from '@maple-design/ui-vue/date'
import type { DatePickerProps as SubpathPanel } from '@maple-design/ui-vue/date'
import { DateRangePicker } from '@maple-design/ui-vue/date-range'
import type { DateRangePickerProps as SubpathRange } from '@maple-design/ui-vue/date-range'

const week: DateWeekStart = 1
const type: DatePickerType = 'week'
const rangeType: DateRangePickerType = 'quarter'
const field: DateProps = { open: true, variant: 'outline', datePickerProps: { dayStartOfWeek: week } }
const range: DateRangeProps = { dayStartOfWeek: week }
const panel: DatePickerProps = { type, dayStartOfWeek: week, disableConfirm: false, modelValue: new Date() }
const rangePanel: DateRangePickerProps = {
  type: rangeType,
  disabled: [false, true],
  modelValue: ['2025-01-01', '2025-01-03'],
}
const options: DatePickerOptions = { dayStartOfWeek: week }
const rangeOptions: DateRangePickerOptions = { dayStartOfWeek: week }
const subpath: SubpathPanel = panel
const subpathRange: SubpathRange = rangePanel
const change: DatePickerEmits['change'] = ['2025-01-01', new Date(), '01/01/2025']
const confirm: DateRangePickerEmits['confirm'] = [['2025-01-01'], [new Date()], ['01/01/2025']]
const focus: DateEmits['focus'] = []
const open: DateRangeEmits['update:open'] = [true]
// @ts-expect-error Pure panels do not control a popup.
const badPanel: DatePickerProps = { open: true }
// @ts-expect-error Input appearance belongs to the field.
const badRangePanel: DateRangePickerProps = { variant: 'outline' }
// @ts-expect-error Removed pre-release alias.
const oldWeek: DatePickerProps = { firstDayOfWeek: 1 }
// @ts-expect-error Week starts are numeric.
const stringWeek: DatePickerProps = { dayStartOfWeek: '1' }
// @ts-expect-error Week range is zero to six.
const badWeek: DateWeekStart = 7
// @ts-expect-error Nested options cannot own the model.
const badOptions: DatePickerOptions = { modelValue: '2025-01-01' }
// @ts-expect-error Nested options cannot own the rules.
const badRangeOptions: DateRangePickerOptions = { disabledDate: () => true }
// @ts-expect-error Field control is a boolean event.
const badOpen: DateEmits['update:open'] = ['true']
void [
  field,
  range,
  panel,
  rangePanel,
  options,
  rangeOptions,
  subpath,
  subpathRange,
  change,
  confirm,
  focus,
  open,
  badPanel,
  badRangePanel,
  oldWeek,
  stringWeek,
  badWeek,
  badOptions,
  badRangeOptions,
  badOpen,
  DatePicker,
  DateRangePicker,
]

const shortcut: DateShortcut = { label: 'next', value: () => new Date(), disabled: false }
const toolsPanel: DatePickerProps = { shortcuts: [shortcut], pickerValue: new Date() }
const navigate: DatePickerEmits['update:pickerValue'] = [new Date()]
const shortcutEvent: DateRangePickerEmits['select-shortcut'] = [shortcut]
// @ts-expect-error Mobile shortcuts use the lightning button.
const badPosition: DatePickerProps = { shortcutsPosition: 'left' }
void [toolsPanel, navigate, shortcutEvent, badPosition]

const currentPanel: DatePickerProps = { showCurrent: false, showNowButton: true }
const currentOptions: DatePickerOptions = { showNowButton: false }
const rangeInteraction: DateRangePickerProps = { showCurrent: false, showNowButton: true }
// @ts-expect-error Removed pre-release current action name.
const oldNow: DatePickerProps = { showNowBtn: true }
const rangeNow: DateRangePickerProps = { exchangeTime: false }
void [currentPanel, currentOptions, rangeInteraction, oldNow, rangeNow]

// @ts-expect-error Range current highlighting is owned by the top-level panel.
const nestedCurrent: DateRangePickerProps = { datePickerProps: { showCurrent: false } }
// @ts-expect-error Private range calendars do not expose single-current actions.
const nestedNow: DateRangePickerProps = { datePickerProps: { showNowButton: true } }
void [nestedCurrent, nestedNow]

// @ts-expect-error Date panels use global Locale, not component-specific dictionaries.
const localDictionary: DatePickerProps = { locale: {} }
// @ts-expect-error Range panels use the same global Locale.
const rangeLocalDictionary: DateRangePickerProps = { locale: {} }
void [localDictionary, rangeLocalDictionary]

const calendarAppearance: DateRangePickerProps = { datePickerProps: { hint: '设备', color: 'red', touchable: false } }
// @ts-expect-error Nested calendars cannot own viewport.
const nestedViewport: DateRangePickerProps = { datePickerProps: { pickerValue: '2025-01-01' } }
// @ts-expect-error Month abbreviation belongs to the range root.
const nestedAbbreviation: DateRangePickerProps = { datePickerProps: { abbreviation: false } }
// @ts-expect-error Range owns its interactiveMode.
const nestedInteractiveMode: DateRangePickerProps = { datePickerProps: { interactiveMode: 'picker' } }
void [calendarAppearance, nestedViewport, nestedAbbreviation, nestedInteractiveMode]

const rootAppearance: import('@maple-design/ui-vue').DateRangeCalendarOptions = { hint: '设备' }
const subpathAppearance: import('@maple-design/ui-vue/date-range').DateRangeCalendarOptions = rootAppearance
void subpathAppearance

// @ts-expect-error Maple does not expose Cedar's nested time-view options.
type TimeView = import('@maple-design/ui-vue').DateTimePickerOptions
// @ts-expect-error Maple does not expose Cedar's nested time-view configuration.
const dateTimeView: DatePickerProps = { timePickerProps: { use12Hours: true } }
// @ts-expect-error Nested time options cannot override date precision.
const nestedTimeFormat: DatePickerProps = { timePickerProps: { format: 'ss' } }
// @ts-expect-error Date constraints belong to the date root.
const nestedTimeRules: DateRangePickerProps = { timePickerProps: { disabledHours: () => [] } }
void [dateTimeView, nestedTimeFormat, nestedTimeRules]

const wheelView: import('@maple-design/ui-vue').DateWheelOptions = { optionCount: 4, optionHeight: 36 }
const dateWheel: DatePickerProps = { pickerProps: wheelView }
// @ts-expect-error Columns are generated by the date owner.
const nestedColumns: DatePickerProps = { pickerProps: { columns: [] } }
// @ts-expect-error Wheel popup state cannot take over the panel.
const nestedWheelOpen: DateRangePickerProps = { pickerProps: { open: true } }
void [dateWheel, nestedColumns, nestedWheelOpen]

const mobileFieldWheel: DateProps = { pickerProps: { optionCount: 4 } }
const mobileRangeViews: DateRangeProps = { pickerProps: { optionHeight: 36 }, datePickerProps: { hint: '设备' } }
void [mobileFieldWheel, mobileRangeViews]

const interactiveMode: DateInteractiveMode = 'picker'
const rootFieldInteractiveMode: DateProps = { interactiveMode: 'scroll' }
const rootRangeInteractiveMode: DateRangeProps = { interactiveMode: 'page' }
const rootPanelInteractiveMode: DatePickerProps = { interactiveMode: 'line' }
const rootRangePanelInteractiveMode: DateRangePickerProps = { interactiveMode }
// @ts-expect-error Removed panelType prop in favor of interactiveMode.
const oldFieldPanelType: DateProps = { panelType: 'calendar' }
// @ts-expect-error Removed standalone presentation prop in favor of interactiveMode.
const oldPanelPresentation: DatePickerProps = { presentation: 'picker' }
// @ts-expect-error Unsupported interactiveMode value.
const unsupportedInteractiveMode: DatePickerProps = { interactiveMode: 'calendarClock' }
// @ts-expect-error Field root owns interactiveMode; nested Options cannot change it.
const nestedFieldInteractiveMode: DatePickerOptions = { interactiveMode: 'page' }
// @ts-expect-error Range field root owns interactiveMode.
const nestedRangeFieldInteractiveMode: DateRangePickerOptions = { interactiveMode: 'picker' }
// @ts-expect-error Subpath Options have the same boundary.
const nestedSubpathInteractiveMode: import('@maple-design/ui-vue/date').DatePickerOptions = { interactiveMode: 'page' }
const nestedRangeSubpathInteractiveMode: import('@maple-design/ui-vue/date-range').DateRangePickerOptions = {
  // @ts-expect-error Range subpath Options cannot own interactiveMode either.
  interactiveMode: 'page',
}
void [
  interactiveMode,
  oldFieldPanelType,
  oldPanelPresentation,
  unsupportedInteractiveMode,
  rootFieldInteractiveMode,
  rootRangeInteractiveMode,
  rootPanelInteractiveMode,
  rootRangePanelInteractiveMode,
  nestedFieldInteractiveMode,
  nestedRangeFieldInteractiveMode,
  nestedSubpathInteractiveMode,
  nestedRangeSubpathInteractiveMode,
]
