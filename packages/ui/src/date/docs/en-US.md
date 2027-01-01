# Date

Select a date, or enable time selection with show-time.

## Basic examples

### Date

```demo
../example/demos/en-US/basic-usage.vue
```

### Date Time

Use `:time-fields="['hour', 'minute']"` to show hours and minutes. Set `format` and `value-format` to minute precision for the displayed text and saved string.

```demo
../example/demos/en-US/date-time.vue
```

### Formatted Value

Choose the saved format with value-format. Year, month and day precision default to YYYY, YYYY-MM and YYYY-MM-DD.

```demo
../example/demos/en-US/value-formats.vue
```

### Month

```demo
../example/demos/en-US/month.vue
```

### Year

```demo
../example/demos/en-US/year.vue
```

### Quarter

```demo
../example/demos/en-US/quarter.vue
```

### Week

```demo
../example/demos/en-US/week.vue
```

## Appearance and date presentation

### Appearance combinations


Use this example for selecting a date. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

```demo
../example/demos/appearance-lab.en-US.vue
```

### Form control size comparison

Compare Input, Button, Select, date/time fields and other single-line controls at the same size. Field variants share the height scale; Button uses outline here. DatePicker/TimePicker are panels; this example uses Date/Time fields. The example includes selected and clearable values, removable tags and long multiple selections. Select/Cascader keep the same size height with tag-nowrap. Long tag text uses ellipsis while removal icons remain available; tags scroll horizontally while clear and arrow controls stay outside the scrolling area. Hover, focus or tap truncated tag text to read its full content; dismiss with an outside click or Escape without changing the selected value. Restore values after clearing to repeat the comparison. Multiline text and wrapping multiple selections can grow with content.

```demo
../../field-decorator/example/demos/control-sizes.en-US.vue
```

### Intro

Form date field that opens `DatePicker` in a bottom popup. Interaction matches Select picker mode: Cancel discards the draft; Confirm writes `v-model`.

### Type Overview

```demo
../example/demos/en-US/type.vue
```

### Instance locale isolation

Date owners read the library's global Locale/Provider and keep `dayStartOfWeek` per instance. They do not switch the host Dayjs default locale or overwrite its base language data. Localized date metadata is registered under each library's own namespace; component instances and source code are not shared.

`valueFormat` is a stable English date protocol, including month-name tokens; `format` display and typed text use the UI language. Language changes do not rewrite or invalidate English month-name models. Numeric default protocols, Date objects and timestamps remain unchanged. The core Chinese locales and Maple built-in languages are loaded; other formats use already registered Dayjs language data, with a safe English fallback.

Date headings, weekdays and action labels follow the local language settings. Wrap the relevant components in LocaleProvider to change their language together.

```demo
../example/demos/en-US/locale-isolation.vue
```

## Time and selection rules

### Time zones, DST and calendar views

`time-zone` accepts an IANA zone such as `America/New_York`. Dates and millisecond timestamps represent instants; strings represent civil time in that zone. Display, text entry, limits, shortcuts and disabled rules share this protocol. Event Dates remain actual instants. Omit the prop for existing host-local behavior. DST gaps are rejected, folds choose the earlier instant, and invalid zones block submission.

`interactive-mode` applies to both fields and standalone panels (`scroll` by default, plus `page`, `line`, and `picker`). `scroll` shows months between the limits with `use-virtual-scroll` enabled by default; without limits, the initial viewport has a one-year window on each side. `line` separates weekday headings from a row of dates, reuses round date selection, and labels the visible week with its date range. Previous/next buttons move by one week. `picker` switches to column wheels. Navigation never commits a field draft. Day-precision date-time uses these views together with the existing quick-time and detailed wheels. Range summaries, endpoint locks, reversed-range feedback and confirmation remain owned by the existing field transaction. Non-day precision retains its existing renderer.

Virtual months have equal height and six week rows. Customize `--mp-date-calendar-scroll-height`, `--mp-date-calendar-month-height`, `--mp-date-calendar-row-height` and `--mp-date-calendar-line-height` together. Existing calendar color tokens cover both brands and light/dark modes. Disabling virtualization renders the entire range.

```demo
../example/demos/en-US/time-zone-views.vue
```

### Multiple

```demo
../example/demos/en-US/multiple.vue
```

## Value model and text input

### String models: date, month and month/day ranges

`format` controls display; `value-format` controls the model and emitted value. The examples produce `"2026-09-10"`, `"2026-09"` and `["09-10", "10-10"]` directly. `MM-DD` has no year and parsing uses the current year; it cannot express cross-year ordering or a leap day in a specific year. For those cases retain `YYYY-MM-DD` and map the submitted payload in application code. The default interactive mode is `scroll` and the default timezone remains browser-local.

```demo
../example/demos/en-US/string-values.vue
```

### Text entry and panel selection

Typed input follows format and is saved using value-format. A formatting function only supplies the display text.

```demo
../example/demos/en-US/text-entry.vue
```

The mobile calendar button has these local extension variables:

| Variable | Default |
| ---------------------------------------- | ----------------------------------- |
| `--mp-date-input-trigger-padding` | `0` |
| `--mp-date-input-trigger-outline-width` | `var(--mp-sys-space-1)` |
| `--mp-date-input-trigger-outline-color` | `var(--mp-sys-color-action-primary)` |
| `--mp-date-input-trigger-outline-offset` | `var(--mp-sys-space-1)` |

## Content and presentation

### Interactive Mode

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Calendar dates, months and years follow reading order; navigation icons mirror, while date values keep their meaning. In paged grids, Left/Right moves focus visually, Up/Down moves one row, and Home/End moves to the row boundary, skipping disabled items. Focus navigation does not select; Enter/Space keeps the existing selection behavior. Navigation is bounded by the displayed grid. Field popovers inherit their source direction.

Set `interactive-mode` (`scroll | page | line | picker`, default `scroll`) on either a field or a standalone panel to switch among continuous scrolling months, paged months, a single-week row, and column wheels.

```demo
../example/demos/en-US/calendar-mode.vue
```

### With FormItem

```demo
../example/demos/en-US/with-form-item.vue
```

## Interaction and field configuration

### Interaction state comparison


Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for selecting a date. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

```demo
../example/demos/state-lab.vue
```

### Rejected controlled close

The parent may reject `update:open(false)` and keep the panel open. An equal controlled-model echo does not reset the confirmed state, so repeated confirmation neither submits nor requests another close. A new date starts a new transaction. The demo shows the model, commit count, and close-request count.

Edits in the popup update a draft. Confirm to update v-model, or cancel to keep the previous value. Use before-commit to validate a save.

```demo
../example/demos/en-US/rejected-close.vue
```

### Field viewport and shortcut events

Set panel options directly on `DateRange`. The single-value `Date` field uses `date-picker-props`.

| Event | Description | Parameters |
| --------------------- | -------------------------------------- | --------------------------------- |
| `update:picker-value` | Request calendar viewport update | value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined |
| `picker-value-change` | Viewport request and formatted payload | value, date(s), formatted text(s) |
| `select-shortcut` | Accepted shortcut object | shortcut: DateShortcut |

Use the calendar arrows to change the displayed month. Choose a shortcut and confirm to apply it.

Changing the first weekday rearranges the calendar and keeps the current selection.

```demo
../example/demos/en-US/field-panel-tools.vue
```

### Shared field and commit protocol

Date / DateRange allow manual entry by default; input-editable can disable it. Time manual entry is controlled by inputEditable. Panels edit a draft and commit on confirmation; cancellation or external closing leaves the value unchanged. Clearing commits an empty value immediately and closes the panel. Date and time ranges display two inputs, retaining a next-day indicator for overnight time ranges.

```demo
../example/demos/en-US/field-protocol.vue
```

### Field and embedded panel

Fields own input and popup state; panels embed directly. day-start-of-week accepts integer 0–6 (Sunday=0), with reactive range-calendar updates. Nested Options configure presentation only, not values, formats, bounds or disabled rules.

```demo
../example/demos/en-US/entry-boundary.vue
```

### Typed passthrough configuration

Use `DatePopupOptions` from `@maple-design/ui-vue` for opt-in boundary checking. Published wide prop types and runtime precedence remain unchanged. Visibility, disabled state and owned updates belong to the host. Top-level popupContainer wins when defined (including false), otherwise the existing nested fallback applies. Select/Cascader keep nested overrides for existing presentation defaults, including unmountOnClose. Date/DateRange filter owned state, rules and listeners; their interaction/offset settings and mobile unmountOnClose are fixed by the renderer.

```demo
../example/demos/passthrough-options.en-US.vue
```

DST gaps, including half-hour transitions, disable only nonexistent times. New civil selections use the earlier fold occurrence. Existing Date/timestamp values preserve their occurrence and hidden milliseconds through zone changes, unchanged confirmation and edits to the opposite endpoint. Strings cannot encode which fold occurrence was intended.

### Copying and editing

Use open-trigger-target to control pointer opening independently. In icon mode, clicking, focusing and typing do not automatically open the panel. input-editable / filterable still controls editing or search. The suffix button, explicit keyboard commands and controlled open can open it.

Use popup-container to choose where the editor is mounted.

While expanded, the native combobox uses `aria-controls` to identify its own named popup. Closing updates the state and removes the link. `aria-label` and `aria-describedby` reach the native input. Custom selected/trigger slots must preserve accessible names, keyboard operation and state associations.

```demo
../example/demos/open-trigger-target.en-US.vue
```

## DatePicker

### Basic Usage

Place the standalone panel on the page and use its actions slot to replace the bottom controls.

Date selection **panel**. DatePicker demos are included on this page; there is no separate date-picker documentation route. See the range documentation for [`DateRangePicker`](/en-US/components/date-range/#daterangepicker). Form fields: [`Date`](/en-US/components/date/) / [`DateRange`](/en-US/components/date-range/).

The embedded panel example explicitly sets `disable-confirm=false`: selecting a date edits the draft; the committed value updates only after confirmation. Changing week start or removing bounds does not commit a value. Restoring bounds does not clear the existing model; an out-of-bounds draft cannot be confirmed until a valid date is selected.

Calendar arrows have localized accessible names: previous/next month in the day panel, year in the month panel, and years in the year list. They use global Locale, allow local LocaleProvider overrides, and fall back to the global translation for missing navigation keys. Boundaries still disable navigation; changing the preview does not commit a date.

```demo
../example/demos/en-US/picker-basic.vue
```

### Month labels

Set panel options directly on `DateRange`. The single-value `Date` field uses `date-picker-props`.

`abbreviation` (boolean, default `true`) controls abbreviated month labels in the calendar month grid. Set it to `false` for full month names from the active Locale. It does not affect weekday labels, headers, wheel columns, or value formats. Range calendars use the top-level option; nested calendar options cannot override it.

```demo
../example/demos/en-US/month-labels.vue
```

### Nested time and wheel views


`pickerProps` uses `DateWheelOptions`: `optionHeight`, `optionCount`, `class`, `style`. It applies to date and time wheels in single/range panels. Generated columns, model, toolbar, field mapping and popup state cannot be overridden. explicitly displays a clock when the time tab is opened.

```demo
../example/demos/en-US/time-presentation.vue
```

### Responsive calendar panels

Resize the preview container to compare calendar panel layouts at different widths. Panel layout changes preserve the selected date.

```demo
../example/demos/en-US/responsive-panels.vue
```

### Shortcuts and calendar viewport

Use the calendar arrows to change the displayed month. Choose a shortcut and confirm to apply it.

```demo
../example/demos/en-US/panel-tools.vue
```

Maple exports `DateShortcut`. A shortcut has `label`, `value` (a value or a lazy callback), optional `format` (input format) and `disabled`. Output uses the panel's `value-format`. Hover/focus previews without committing; click uses the same validation and confirmation flow as date selection. `preview-shortcut=false` disables preview, not selection. Pass a nonempty `shortcuts` array to show the lightning button in the action bar. Tap it to open the presets.

`picker-value` controls the calendar viewport, not selection. `default-picker-value` is read only on initialization. A range viewport contains two dates. Navigation emits `update:picker-value` and `picker-value-change(value, dates, texts)`, never `change` or `select`. Ignoring a controlled update keeps the previous viewport. `select-shortcut(shortcut)` fires only for an accepted shortcut selection. Mobile wheel presentations do not expose calendar month navigation. Fields configure these options through `date-picker-props` and forward the same three events.

### Current highlighting and selection

```demo
../example/demos/en-US/current-range.vue
```

| Prop | Meaning | Default |
| ----------------- | ----------------------------------------------------------------------------------------- | ------- |
| `show-current` | Highlight the current day/month/year in calendar presentations; does not select or commit | true |
| `show-now-button` | Show Now; hidden for multiple selection, updates the active range endpoint | true |

Now uses the panel's type, time precision and value-format and follows disabled/readonly, min/max and date/time rules. It only updates the draft. Even with disable-confirm enabled, Now and subsequent edits require confirmation; cancelling discards the draft. Date and date-time panels and ranges behave consistently in standalone panels and field editors; ranges update only the active endpoint without swapping. Neither mounting nor changing highlighting writes to the model.

The actions slot provides `{ confirm, disabled, selectNow, nowDisabled }`. Custom UI must call these protected functions; it must not write directly to the model.

Date and date-time ranges edit only the active endpoint. Neither manual selection nor Now swaps endpoints. Reversed drafts show a red footer message and disable Confirm until corrected; correcting the range still requires explicit confirmation. Cancel discards the draft. Bounds, disabled date/time rules and locked endpoints remain enforced. Time-only ranges retain their next-day behavior.

### Interactive Mode

Standalone panels use `interactive-mode="scroll"` by default and support switching across `scroll`, `page`, `line`, and `picker`.

```demo
../example/demos/en-US/picker-calendar.vue
```

### Month Picker

Use `type` prop to change the type of the picker. The default value of `type` is `date`.

```demo
../example/demos/en-US/picker-month.vue
```

### Multiple

Use `multiple` prop to select multiple dates, at this time, `date` is an array.

```demo
../example/demos/en-US/picker-multiple.vue
```

### Range

Use `range` prop to select date range, at this time, `date` is `[startDate, endDate]`.

```demo
../example/demos/en-US/picker-range.vue
```

### Date Limit

Use `min` and `max` prop to allow the maximum and minimum date, and use `disabled-date` prop to disable dates that cannot be selected.

Changing min or max updates the selectable dates immediately. The bound selection keeps its value.

```demo
../example/demos/en-US/picker-limit.vue
```

### Date Time

Enable `show-time` for date and time. Both fields and standalone `DatePicker` select interaction through `interactive-mode`:

- `scroll` / `page` / `line`: Calendar view with the expandable time wheel bar when `show-time` is enabled
- `picker`: Top switcher toggles between Y/M/D and hour/minute(/second) wheel columns, preserving the other part of the value

The active button is highlighted. Date-only and time-only panels do not show these buttons. Changing views does not commit a value. Top summaries only display the value and cannot be clicked or focused.

```demo
../example/demos/en-US/picker-date-time.vue
```

## API

### Date Props

| Prop | Description | Type | Default behavior |
| --- | --- | --- | --- |
| `before-commit` | Explicit field-save guard using payload, done and context | `FormBeforeFieldCommit` | `undefined` |
| `clearable` | Allow clearing with disabled, readonly and pending guards | `boolean` | `true` |
| `date-fields` | Date wheel columns in display order, e.g. `['month', 'day']` for month and day. | `readonly DatePickerField[]`<br>`DatePickerField: 'month' \| 'year' \| 'day'` | Based on `type` |
| `shortcuts` | Presets opened by the lightning button | `DateShortcut[]` | — |
| `date-picker-props` | Date-panel presentation options, with model/rules/type owned by the field | `DatePickerOptions` | `{}` |
| `default-open` | Initial uncontrolled opening, read only at creation | `boolean` | `false` |
| `default-value` | Initial uncontrolled value, read only at creation | `DateValue \| DateValue[]` | `undefined` |
| `disable-confirm` | Commit on selection; false retains draft for confirmation | `boolean` | `false` |
| `disabled` | Disable interaction; fields inherit FormItem/Form when unset | `boolean` | Inherited, finally false |
| `disabled-date` | Return true to disable the date; side is start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | Return disabled hour/minute/second lists for a date and endpoint | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `edit-mode` | Field editing mode, inherited from FormItem/Form when unset | `FormFieldEditMode`<br>`'direct' \| 'popup'` | Inherited, finally popup |
| `empty-text` | Empty text in read-pretty mode | `string` | Inherited, finally '-' |
| `empty-value` | Clear output or synchronous factory, independent of emptyValues recognition | `DateValue \| null \| (() => DateValue \| null \| undefined)` | `undefined` |
| `empty-values` | Empty-value recognition list, replaced rather than merged. [Empty value rules](/en-US/guide/empty-values/) | `readonly unknown[]` | Inherited/family default |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus` | `undefined` |
| `format` | Display/text-input format; a function only formats without reverse text parsing | `string \| ((date: Date) => string)` | From precision/time settings |
| `hint` | Floating placeholder hint, suppressed by an outer Form label | `boolean` | `false` |
| `input-editable` | Allow text input without removing panel selection | `boolean` | `true` |
| `interactive-mode` | Panel interaction mode for fields and standalone panels, independent of `edit-mode` | `scroll \| page \| line \| picker` | `scroll` |
| `loading` | Manual loading feedback, independent of event return values | `boolean` | `false` |
| `loading-mode` | Loading indicator style. Use default for the spinner or line for a progress line beneath the field. Loading does not implicitly disable editing or change readonly. Set those states separately. | `default \| line` | default |
| `max` | Inclusive maximum; a supplied invalid boundary is not silently ignored | `DateValue` | `undefined` |
| `min` | Inclusive minimum; a supplied invalid boundary is not silently ignored | `DateValue` | `undefined` |
| `model-value` | External date value; undefined is uncontrolled, null is explicitly empty | `DateValue \| DateValue[] \| null` | `undefined` |
| `multiple` | Maple multiple selection; avoid enabling range mode at the same time | `boolean` | `false` |
| `open` | Controlled field editor opening | `boolean` | `undefined` |
| `open-trigger-target` | Open by field or icon click, without restricting keyboard opening | `field \| icon` | field |
| `picker-props` | Maple date/time wheel presentation options, excluding the root model/rules | `DateWheelOptions` | `{}` |
| `placeholder` | Field placeholder, following Locale when omitted | `string` | `undefined` |
| `popup-container` | Editor container; false renders in place | `PopupContainer` | Shared container default |
| `popup-props` | Trigger presentation options, filtering owned state/model/rules/control listeners at runtime | `Record<string, unknown>` | `{}` |
| `read-pretty` | Read-pretty presentation without an editor, independent of readonly | `boolean` | Inherited, finally false |
| `readonly` | Readonly; fields allow focus/copy without value changes or opening editing | `boolean` | Inherited, finally false |
| `separator` | Separator text for joined/range display, including an empty string | `string` | `, ` |
| `show-time` | Enable time precision/selection, with visible precision controlled by format | `boolean` | `false` |
| `size` | Five sizes, following field Form inheritance | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | Inherited, finally md |
| `time-fields` | Time wheel columns in display order when `show-time` is enabled. | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | Hour, minute, second |
| `time-zone` | IANA time zone; an invalid zone does not fall back to a valid selectable value | `string` | System local time zone |
| `type` | Date precision | `date \| month \| year \| week \| quarter` | `date` |
| `use-virtual-scroll` | Use virtual rendering for the Maple scroll viewport | `boolean` | `true` |
| `value-format` | Serialized model format: Date, timestamp or format tokens, independent of display format | `string` | From precision/time settings |
| `variant` | Field appearance | `filled \| outline \| standard` | `outline` |

### Date Events

| Event | When it fires | Listener arguments |
| --- | --- | --- |
| `update:modelValue` | Requests a v-model update when a value is committed. | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | The committed value changes. | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `select` | The user selects a candidate and updates the draft. | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `update:pickerValue` | Calendar navigation requests an updated viewport. | `value: Date \| string \| number` |
| `picker-value-change` | The visible calendar dates change. | `value: Date \| string \| number, dates: Date \| undefined, texts: string` |
| `select-shortcut` | A shortcut is accepted. The argument is the original shortcut item. | `shortcut: NonNullable<DateProps['shortcuts']>[number]` |
| `clear` | The user clears the field. | None |
| `click` | The user clicks the field trigger. | `event: Event` |
| `focus` | Focus enters the field. | None |
| `blur` | Focus leaves the field. | None |
| `update:open` | Requests an update to v-model:open. | `open: boolean` |
| `open-change` | Opening or closing is requested. | `open: boolean` |

The listener receives separate arguments: `value` follows `value-format`, `dates` contains parsed dates and `texts` contains display text formatted with `format`.

### Date Methods

| Method | Description | Arguments | Returns |
| ------- | ---- | ---- | ------ |
| `focus` | Focus | `-` | `-` |
| `blur` | Blur | `-` | `-` |

### Date Slots

| Slot | Description | Prop |
| ------------- | ------------ | ------------------------------------ |
| `selected` | Selected content | `-` |
| `read` | Customize the read-pretty display | `{ value, text }` |
| `prefix` | Content before the date | `-` |
| `clear-icon` | Clear icon | `clear: (e: Event) => void` |
| `suffix` | Suffix | `-` |
| `suffix-icon` | Arrow icon | `focus: boolean, popupOpen: boolean` |

### DatePicker Props

| Prop | Description | Type | Default behavior |
| --- | --- | --- | --- |
| `abbreviation` | Use abbreviated month-grid names; false uses full month names | `boolean` | `true` |
| `button-elevation` | Elevation of Maple internal calendar buttons | `boolean \| number` | `true` |
| `color` | Maple calendar color | `string` | Theme default |
| `date-fields` | Date wheel columns in display order, e.g. `['month', 'day']` for month and day. | `readonly DatePickerField[]`<br>`DatePickerField: 'month' \| 'year' \| 'day'` | Based on `type` |
| `day-start-of-week` | First day of week for calendars, an integer from 0 to 6 | `DateWeekStart` | `0` |
| `default-picker-value` | Initial calendar viewport, read once; selected values take precedence over the current date | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-value` | Initial uncontrolled value, read only at creation | `DateValue \| DateValue[]` | `undefined` |
| `disable-confirm` | Commit on selection; false retains draft for confirmation | `boolean` | `true` |
| `disabled` | Disable panel selection and commit | `boolean` | `false` |
| `disabled-date` | Return true to disable the date; side is start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | Return disabled hour/minute/second lists for a date and endpoint | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `elevation` | Panel elevation; false disables its shadow | `boolean \| number` | `false` |
| `empty-value` | Clear output or synchronous factory, independent of emptyValues recognition | `DateValue \| null \| (() => DateValue \| null \| undefined)` | `undefined` |
| `format` | Display/text-input format; a function only formats without reverse text parsing | `string \| ((date: Date) => string)` | From precision/time settings |
| `hint` | Maple summary hint, effective when the summary region is displayed | `string` | `Locale` |
| `interactive-mode` | Panel interaction mode for fields and standalone panels, independent of `edit-mode` | `scroll \| page \| line \| picker` | `scroll` |
| `max` | Inclusive maximum; a supplied invalid boundary is not silently ignored | `DateValue` | `undefined` |
| `min` | Inclusive minimum; a supplied invalid boundary is not silently ignored | `DateValue` | `undefined` |
| `model-value` | External date value; undefined is uncontrolled, null is explicitly empty | `DateValue \| DateValue[] \| null` | `undefined` |
| `multiple` | Maple multiple selection; avoid enabling range mode at the same time | `boolean` | `false` |
| `picker-props` | Maple date/time wheel presentation options, excluding the root model/rules | `DateWheelOptions` | `{}` |
| `picker-value` | Controlled calendar viewport, separate from selection; range viewports contain two dates | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `preview-shortcut` | Preview shortcuts on hover/focus without committing | `boolean` | `true` |
| `range` | Range mode of the Maple general standalone panel | `boolean` | `false` |
| `readonly` | Readonly panel without candidate changes or commits | `boolean` | `false` |
| `shortcuts` | Shortcuts with values or on-demand synchronous value factories, optional format/disabled | `DateShortcut[]` | `[]` |
| `show-current` | Highlight the current date without changing selection or model | `boolean` | `true` |
| `show-now-button` | Show the Now button in single-selection mode | `boolean` | `true` |
| `show-time` | Enable time precision/selection, with visible precision controlled by format | `boolean` | `false` |
| `time-fields` | Time wheel columns in display order when `show-time` is enabled. | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | Hour, minute, second |
| `time-zone` | IANA time zone; an invalid zone does not fall back to a valid selectable value | `string` | System local time zone |
| `title-color` | Maple summary-title background, taking precedence over color | `string` | Theme default |
| `touchable` | Maple calendar touch paging, subject to viewport mode and readonly rules | `boolean` | `true` |
| `type` | Date precision | `date \| month \| year \| week \| quarter` | `date` |
| `use-virtual-scroll` | Use virtual rendering for the Maple scroll viewport | `boolean` | `true` |
| `value-format` | Serialized model format: Date, timestamp or format tokens, independent of display format | `string` | From precision/time settings |

### DatePicker Events

| Event | When it fires | Listener arguments |
| --- | --- | --- |
| `update:modelValue` | Requests a v-model update when a value is committed. | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | The committed value changes. | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `select` | The user selects a candidate and updates the draft. | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `confirm` | A valid selection is confirmed. | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `update:pickerValue` | Calendar navigation requests an updated viewport. | `value: Date \| string \| number \| (Date \| string \| number)[]` |
| `picker-value-change` | The visible calendar dates change. | `value: Date \| string \| number \| (Date \| string \| number)[], dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `select-shortcut` | A shortcut is accepted. The argument is the original shortcut item. | `shortcut: NonNullable<DatePickerProps['shortcuts']>[number]` |

The listener receives separate arguments: `value` follows `value-format`, `dates` contains parsed dates and `texts` contains display text formatted with `format`.

### DatePicker Slots

`weekIndex` is the nth day of the week, starting at `0` on the weekend

| Name | Description | Arguments |
| ---------- | ------------------ | -------------------------------------------------------------------- |
| `year` | Custom the year in the title | `year: YYYY` |
| `month` | Custom the month in the title | `year: YYYY` <br> `month: MM` |
| `date` | Custom the date in the title | `year: YYYY` <br> `month: MM` <br> `date: DD` <br> `week: weekIndex` |
| `range` | Custom range in the title | `choose: [startData, endDate]` |
| `multiple` | Custom multiple selection in the title | `choose: ['YYYY-MM-DD' \| 'YYYY-MM']` |
| `actions` | Customize the confirm and Now buttons in the panel footer | `{ confirm, disabled, selectNow, nowDisabled }` |
| `extra` | Add content above the footer buttons | — |





## Types

```ts
import {
  Date as DateField,
  DatePicker,
  type DateProps,
  type DateInstance,
  type DatePickerProps,
  type DatePickerInstance,
} from '@maple-design/ui-vue'
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-date-calendar-disabled-opacity` | `0.4` | `opacity` |
| `--mp-date-calendar-line-height` | `60px` | `grid-auto-rows` |
| `--mp-date-calendar-month-height` | `320px` | `height` |
| `--mp-date-calendar-row-height` | `38px` | `grid-auto-rows`, `line-height` |
| `--mp-date-calendar-scroll-height` | `320px` | `height` |
| `--mp-date-calendar-background-color-selected` | `var(--mp-sys-color-action-primary)` | `background` |
| `--mp-date-calendar-color-selected` | `var(--mp-button-solid-text-color)` | `color` |
| `--mp-date-calendar-today-color` | `var(--mp-sys-color-content-brand)` | `background` |
| `--mp-date-input-trigger-outline-color` | `var(--mp-sys-color-action-primary)` | Component styling |
| `--mp-date-input-trigger-outline-offset` | `var(--mp-sys-space-1)` | Component styling |
| `--mp-date-input-trigger-outline-width` | `var(--mp-sys-space-1)` | Component styling |
| `--mp-date-input-trigger-padding` | `0` | `padding` |
| `--mp-date-picker-actions-padding` | `0 8px 12px 8px` | `padding` |
| `--mp-date-picker-body-background-color` | `#fff` | `background`, `background-color` |
| `--mp-date-picker-body-height` | `280px` | `height`, `min-height` |
| `--mp-date-picker-body-padding` | `0` | `padding` |
| `--mp-date-picker-border-radius` | `4px` | `border-radius` |
| `--mp-date-picker-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-date-picker-header-arrow-filter` | `opacity(0.54)` | `filter` |
| `--mp-date-picker-header-color` | `#555` | `color` |
| `--mp-date-picker-header-padding` | `4px 16px` | `padding` |
| `--mp-date-picker-main-color` | `rgba(0, 0, 0, 0.87)` | `color` |
| `--mp-date-picker-min-width` | `290px` | `min-width` |
| `--mp-date-picker-panel-background-color` | `var(--mp-sys-color-surface-overlay)` | `background`, `box-shadow` |
| `--mp-date-picker-panel-border` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-date-picker-panel-date-width` | `265px` | `flex`, `min-width`, `width` |
| `--mp-date-picker-panel-preferred-width` | `var(--mp-date-picker-popover-width)` | `width` |
| `--mp-date-picker-panel-border-radius` | `8px` | `border-radius` |
| `--mp-date-picker-popover-gap` | `32px` | `max-height`, `max-width` |
| `--mp-date-picker-popover-max-height` | `calc(100dvh - var(--mp-date-picker-popover-gap))` | `max-height` |
| `--mp-date-picker-popover-width` | `calc(var(--mp-date-picker-panel-date-width) + 2px)` | `width` |
| `--mp-date-picker-range-background-color` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-date-picker-range-background-color-disabled` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-date-picker-range-preview-background-color` | `var(--mp-sys-color-fill-subtle)` | `background` |
| `--mp-date-picker-range-preview-outline` | `1px dashed var(--mp-sys-color-action-primary)` | `outline` |
| `--mp-date-picker-title-background-color` | `var(--mp-date-picker-body-background-color)` | `background` |
| `--mp-date-picker-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-date-picker-title-date-font-size` | `34px` | `font-size` |
| `--mp-date-picker-title-date-font-weight` | `500` | `font-weight` |
| `--mp-date-picker-title-date-height` | `48px` | `min-height` |
| `--mp-date-picker-title-date-justify-content` | `normal` | `justify-content` |
| `--mp-date-picker-title-date-range-font-size` | `20px` | `font-size` |
| `--mp-date-picker-title-height` | `105px` | `min-height` |
| `--mp-date-picker-title-hint-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-date-picker-title-hint-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-date-picker-title-padding` | `16px` | `padding` |
| `--mp-date-picker-title-year-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-date-picker-title-year-font-weight` | `500` | `font-weight` |
| `--mp-date-picker-title-year-margin-bottom` | `8px` | `margin-bottom` |
| `--mp-date-picker-title-year-min-height` | `21px` | `min-height` |
| `--mp-date-picker-wheel-font-size` | `5cqi` | `font-size` |
| `--mp-date-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-date-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-date-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-date-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |
| `--mp-day-picker-content-item-button-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-day-picker-content-item-button-height` | `32px` | `height`, `inset-inline-end`, `inset-inline-start`, `top`, `width` |
| `--mp-day-picker-content-item-button-width` | `32px` | `width` |
| `--mp-day-picker-content-item-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-day-picker-content-item-min-height` | `21px` | `min-height` |
| `--mp-day-picker-content-item-padding` | `2px 0` | `padding` |
| `--mp-day-picker-content-item-width` | `14.28%` | `width` |
| `--mp-day-picker-head-item-color` | `rgba(0, 0, 0, 0.38)` | `color` |
| `--mp-day-picker-head-item-font-weight` | `600` | `font-weight` |
| `--mp-day-picker-head-item-padding` | `8px 0` | `padding` |
| `--mp-month-picker-item-button-max-width` | `140px` | `max-width` |
| `--mp-month-picker-item-height` | `56px` | `height` |
| `--mp-month-picker-item-width` | `33%` | `width` |
| `--mp-month-picker-padding` | `0 12px` | `padding` |
| `--mp-year-picker-item-button-max-width` | `140px` | `max-width` |
| `--mp-year-picker-item-height` | `56px` | `height` |
| `--mp-year-picker-item-width` | `33%` | `width` |
| `--mp-year-picker-padding` | `0 12px` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-date-calendar-background-color-selected: var(--mp-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
