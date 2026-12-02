import type { PropType } from 'vue'
import { dateRangeValueProps, dateRuleProps } from '../date/core-props'
import { dateNowProps } from '../date/date-current'
import { datePanelProps } from '../date/panel-props'
import { pickProps } from '../utils/components'
import type { DateRangeCalendarOptions } from './calendar-options'
import { props as presentationProps } from './presentation-props'

export type { DateRangeCalendarOptions } from './calendar-options'

export type { DateRangePickerPresentation } from './presentation-props'

export const props = {
  // Explicit public view capabilities; renderer glue must not become API by spreading.
  ...pickProps(presentationProps, [
    'rangeGrouping',
    'dateFields',
    'timeFields',
    'abbreviation',
    'pickerProps',
    'elevation',
  ]),
  presentation: { ...presentationProps.presentation, default: 'calendarPicker' as const },
  ...datePanelProps,
  ...dateNowProps,
  ...dateRangeValueProps,
  exchangeTime: { type: Boolean, default: undefined },

  datePickerProps: {
    type: Object as PropType<DateRangeCalendarOptions>,
    default: () => ({}),
  },
  disabled: { type: [Boolean, Array] as PropType<boolean | boolean[]>, default: undefined },
}
export type DateRangePickerProps = import('../_utils/public-props').CompatiblePublicProps<typeof props>

export type DateRangePickerType = NonNullable<DateRangePickerProps['type']>
/** 可复用的范围面板设置。 */
export type DateRangePickerOptions = Omit<
  DateRangePickerProps,
  | keyof typeof dateRuleProps
  | 'modelValue'
  | 'defaultValue'
  | 'disabled'
  | 'readonly'
  | 'presentation'
  | 'rangeGrouping'
  | 'dateFields'
  | 'timeFields'
>

export type { DatePickerField } from '../_components/picker-field/fields'
