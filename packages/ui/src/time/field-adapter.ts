import { h, watch, type Component } from 'vue'
import type { FieldPresentationAdapter } from '../_components/field-presentation/with-field-presentation'
import { provideRangeField } from '../_components/picker-field/range-field-context'
import { defaultDateTextTimePickerHint } from '../locale/defaults/date'
import { useI18n } from '../locale/runtime'
import type TimeRangePicker from '../time-range/TimeRangePicker.vue'
import { getTimeCommitValue } from './time-commit'
import { formatTimeValue, parseTimeValue } from './time-value'
import type TimePicker from './TimePicker.vue'

const timeFieldDefaults: Record<string, string> = {
  timePickerHint: defaultDateTextTimePickerHint,
}

export function timeFieldAdapter(
  picker: typeof TimePicker | typeof TimeRangePicker,
  range: boolean,
): FieldPresentationAdapter {
  return {
    methods: ['focus', 'blur'],
    setup({ editorActive }) {
      if (range) {
        const activeIndex = provideRangeField()
        watch(editorActive, (active) => {
          if (!active) {
            activeIndex.value = 0
          }
        })
      }
      const { message } = useI18n(timeFieldDefaults)
      return { t: (key: string) => message<string>(key) }
    },
    defaultPresentation: 'popup',
    placeholder: range ? undefined : (_props, state) => state?.t('timePickerHint'),
    text: (value, props) =>
      (Array.isArray(value) ? value : [value])
        .map((part) => formatTimeValue(part, props))
        .filter(Boolean)
        .join(props.separator ?? ' ~ '),
    valid: (value, props) =>
      value == null ||
      value === '' ||
      (Array.isArray(value) && !value.length) ||
      getTimeCommitValue(value, props, range) !== undefined,
    changeArgs: (value, props) => [
      value,
      Array.isArray(value)
        ? value.map((part) => parseTimeValue(part, props)?.toDate())
        : parseTimeValue(value, props)?.toDate(),
    ],
    editor: ({ props, value, update, emit, slots, disabled, readonly }) =>
      h(
        picker as Component,
        {
          ...props.timePickerProps,
          ...props.timeRangePickerProps,
          ...Object.fromEntries(
            Object.keys(picker.props)
              .filter((key) => key in props)
              .map((key) => [key, props[key]]),
          ),
          modelValue: value,
          defaultValue: undefined,
          disabled,
          readonly,
          disableConfirm: true,
          pickerProps: { ...props.pickerProps, toolbar: false },
          onDraftInitialize: update,
          onSelect: (next: any, dates: any) => {
            update(next)
            emit('select', next, dates)
          },
        },
        Object.fromEntries(Object.entries(slots).filter(([key]) => !['footer', 'read', 'default'].includes(key))),
      ),
  }
}
