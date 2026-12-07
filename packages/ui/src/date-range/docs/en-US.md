# DateRange

Select a start and end date.

## Basic examples

### Basic Usage

In `endpoint` mode, click either summary at the top to switch the edited endpoint. Each opening selects the start endpoint (or the end when only the start is locked) and returns the calendar to the start date when available, clamped to date bounds; explicitly controlled picker-value remains owned by the caller. Confirm changes the edited endpoint and cancel preserves committed values.

Summary blocks have no visible start/end captions. The active endpoint is highlighted. Summary buttons and the footer view button support Tab, Enter and Space, with `aria-pressed` indicating selection. Switching views does not commit; cancel restores committed values.

Form date-range **field** that opens DateRangePicker. Range panel demos are included below on this page; there is no separate date-range-picker documentation route. Same interaction as `Date`: Cancel discards draft; Confirm writes `v-model`.

- Uses the calendar by default; in `endpoint` mode, `panel-type="picker"` selects date columns.
- `panel-type="calendar"`: calendar panel
- `show-time`: a half-hour quick time Picker beside the calendar and a footer button for detailed time columns.

```demo
../example/demos/en-US/basic-usage.vue
```

### Date-time grouping

In `part` mode, the footer button shows the start and end times. In `endpoint` mode, select a date at the top to see its time on the button. Select the time to open the time wheels, then select the date range or active date on the same button to return to the calendar.

```demo
../example/demos/en-US/datetime-grouping.vue
```

### Quarter range

Edit one endpoint with `endpoint`, or select both quarters in sequence with the default `part` grouping. The arrows move one year at a time.

```demo
../example/demos/en-US/quarter-range.vue
```

### Range grouping

The default is `part`. The calendar shows the start/end switcher in `endpoint` mode. In the paired time view, captions show both times. Use either wheel group to choose which endpoint Now updates.

Use `endpoint` when the dates are far apart or you often change one end. For example, when extending an annual contract, select End and change the expiry date while keeping the original start date. Use the default `part` to select a range such as a weekend in two clicks.

Choose an endpoint to edit with `endpoint`. With `part`, choose the start and end on one calendar. For a date-time range, use the clock below to edit both times.

With the default grouping, picking dates in reverse swaps the dates and keeps each endpoint’s time. Reversed times on the same day swap. When editing by endpoint, an end before the start disables confirmation until corrected.

```demo
../example/demos/en-US/range-grouping.vue
```

## Appearance and date presentation

### Appearance combinations


Use this example for booking and query date ranges. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

```demo
../example/demos/appearance-lab.en-US.vue
```

### Custom Separator

```demo
../example/demos/en-US/separator.vue
```

## Time and range rules

### Bounds and endpoint rules


On mobile, you can adjust the end date independently. Confirm commits the range; Cancel discards the draft. This demo allows September only and disables Sundays for the end date.

Changing min or max updates the selectable dates immediately. The bound selection keeps its value.

```demo
../example/demos/en-US/boundaries.vue
```

### Intro

Date range selection **panel**. Embed alone when you only need the panel.

In `endpoint` mode, the top summary displays start and end values in separate background blocks without captions or a chevron. Clicking a summary selects and highlights the endpoint. Existing endpoints navigate to their date; empty endpoints preserve the current calendar viewport.

- Default `calendarPicker` (`calendar` also applies): a single-selection calendar highlights only the active endpoint, without range bands. A half-hour quick time Picker appears on the right when `show-time` is enabled.
- `presentation="picker"`: date columns for the selected endpoint, using 1/2/3 columns for year/month/date.
- With time enabled, the clock button at the bottom right opens the detailed time Picker and changes to a calendar icon for returning to the date view.
- Detailed time uses 2 columns without seconds or 3 with seconds, with matching unit labels. Endpoint switching preserves the view and the other endpoint. Viewing or switching does not round or commit a time.
- Date-only ranges hide the quick time Picker and view button.

Form field: [`DateRange`](/en-US/components/date-range/). Single date panel: [`DatePicker`](/en-US/components/date/#datepicker).

## Value model and text input

### String models: date, month and month/day ranges


`format` controls display; `value-format` controls the model and emitted value. The examples produce `"2026-09-10"`, `"2026-09"` and `["09-10", "10-10"]` directly. `MM-DD` has no year and parsing uses the current year; it cannot express cross-year ordering or a leap day in a specific year. For those cases retain `YYYY-MM-DD` and map the submitted payload in application code. The default calendar remains page mode and the default timezone remains browser-local.

Choose the saved format with value-format. Year, month and day precision default to YYYY, YYYY-MM and YYYY-MM-DD.

```demo
../example/demos/en-US/string-values.vue
```

### Text entry and panel selection

Typed input follows format and is saved using value-format. A formatting function only supplies the display text.

```demo
../example/demos/en-US/text-entry.vue
```

### Date Time

Use `:time-fields="['hour', 'minute']"` to show hours and minutes. Set `format` and `value-format` to minute precision for the displayed text and saved string.

```demo
../example/demos/en-US/date-time.vue
```

## Content and presentation

### Cross-month, DST and endpoint locks


```demo
../example/demos/en-US/zoned-range.vue
```

### Calendar Mode

Fields also support Picker wheels. Use `panel-type="calendar | picker"` to switch content; the example also supports date-time ranges. Field `edit-mode` selects the container. Empty calendar summaries display “Select start / Select end”; both valid endpoints are required to confirm.

Set panel-type on a field or presentation on a standalone panel to choose the calendar or wheel view.

```demo
../example/demos/en-US/calendar-mode.vue
```

Picker wheels stage missing endpoints when opened and show the candidate dates in the summaries, so confirmation does not require scrolling first. An empty range starts at the same valid date/time; a missing endpoint prefers the existing endpoint. Bounds, disabled rules and endpoint locks remain enforced. Without a valid candidate, confirmation stays disabled. Initialization emits no select/change/model events: Confirm saves the draft and Cancel discards it. Returning to the calendar keeps the draft.

Field `edit-mode` selects the `direct` / `popup` container; `panel-type` selects `calendar` / `picker` content. Standalone `DateRangePicker` uses `presentation` for its content mode.

### Type

```demo
../example/demos/en-US/type.vue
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

Use this example for booking and query date ranges. Adjust read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

```demo
../example/demos/state-lab.vue
```

### Rejected controlled close

The parent may reject a close request and keep the range panel open. Repeating confirmation of one selection neither submits nor requests another close. Changing an endpoint starts a new confirmation transaction. In calendar mode, the first click chooses a new start and the second chooses the end; an equal controlled-array rerender preserves the first click.

Edits in the popup update a draft. Confirm to update v-model, or cancel to keep the previous value. Use before-commit to validate a save.

```demo
../example/demos/en-US/rejected-close.vue
```

### Field viewport and shortcut events

Pass a nonempty `shortcuts` array to the field or standalone picker. Tap the lightning button to open the presets, choose a range, then confirm.

Listen for `update:picker-value` on the field and write the requested viewport back to `picker-value`. Navigating leaves the selection intact.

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

### Range panel interaction

Date and date-time ranges edit only the active endpoint. Neither manual selection nor Now swaps endpoints. Reversed drafts show a red footer message and disable Confirm until corrected; correcting the range still requires explicit confirmation. Cancel discards the draft. Bounds, disabled date/time rules and locked endpoints remain enforced. Time-only ranges retain their next-day behavior.

### Disabled units inside a range

`disabled-date` restricts the start and end. A range may span disabled interior units; it is not scanned unit by unit or automatically truncated. The same rule applies to dates, months, and years. Disabled interior cells stay gray. Paging preserves the selected first endpoint and clears hover previews; reverse clicks are ordered chronologically.

Standalone DatePicker / DateRangePicker panels and inline fields share a 265px calendar width. Date and time controls appear side by side when space permits and wrap in narrow containers. Explicit `presentation="picker"` preserves wheels. Standalone confirmation and the actions slot remain owned by the panel.

`read-pretty` is an independent boolean alongside `readonly` and `disabled`. It inherits from field to FormItem to Form; explicit `false` overrides the parent. The default is `false`. Reading mode renders no editor.

On the standalone `DateRangePicker` with `show-time`, the lightning button opens quick ranges such as Last 7 days. Choose a preset to stage both endpoints, then confirm. Custom `shortcuts` replace the built-in presets. In endpoint mode, the half-hour list beside the calendar changes only the active endpoint’s time.

### Field and embedded panel

Fields own input and popup state; panels embed directly. day-start-of-week accepts integer 0–6 (Sunday=0), with reactive range-calendar updates. Nested Options configure presentation only, not values, formats, bounds or disabled rules.

The “disable day 20 as the end” switch changes `disabled-date` dynamically. A pending 10–20 range cannot commit while blocked; the committed model stays unchanged. Unblocking only restores confirmation eligibility, without committing. Day 20 remains valid as the start.

Date headings, weekdays and action labels follow the local language settings. Wrap the relevant components in LocaleProvider to change their language together.

```demo
../example/demos/en-US/entry-boundary.vue
```

### Typed passthrough configuration

Use `DateRangePopupOptions` from `@maple-design/ui-vue` for opt-in boundary checking. Published wide prop types and runtime precedence remain unchanged. Visibility, disabled state and owned updates belong to the host. Top-level popupContainer wins when defined (including false), otherwise the existing nested fallback applies. Select/Cascader keep nested overrides for existing presentation defaults, including unmountOnClose. Date/DateRange filter owned state, rules and listeners; their interaction/offset settings and mobile unmountOnClose are fixed by the renderer.

```demo
../example/demos/passthrough-options.en-US.vue
```

### Copying and editing

Use open-trigger-target to control pointer opening independently. In icon mode, clicking, focusing and typing do not automatically open the panel. input-editable / filterable still controls editing or search. The suffix button, explicit keyboard commands and controlled open can open it.

```demo
../example/demos/open-trigger-target.en-US.vue
```

### Shortcuts and calendar viewport

DateRangePicker also supports shortcuts, preview-shortcut and picker-value/default-picker-value. Range viewports have two dates; shortcuts cannot change locked endpoints and previews do not commit. Events: update:picker-value, picker-value-change(value, dates, texts), select-shortcut(shortcut). See [Date](/en-US/components/date/#shortcuts-and-calendar-viewport) shortcuts. DateRange accepts these props and emits these events directly.

### Current endpoint selection

show-current controls highlighting only. Range fields provide Now by default, controlled by top-level `show-now-button` and editing only the active endpoint. Reversed ranges show a red warning and disable confirmation; disabled-date/time violations disable Now. See Date's current-date/range-policy example.

Top-level show-current alone controls highlighting. Nested date-picker-props rejects showCurrent/showNowButton to avoid ineffective/conflicting settings.

### Clear within the edit draft

Clearing changes the draft. Confirm to submit empty-value, or cancel to restore the previous range.

```demo
../example/demos/reference-clear.en-US.vue
```

## DateRangePicker

### Basic Usage

```demo
../example/demos/en-US/picker-basic.vue
```

### Endpoint locks

Locking both endpoints does not block parent model updates, but dates and confirmation stay disabled. Unlocking the start afterward restores editing without submitting. Choosing 16 and confirming retains the new end 22 rather than restoring the old end 15.

“External range 18~~22” updates the parent model directly: the pending draft synchronizes and the locked endpoint uses the new model as its baseline. This update adds no selection or confirmation events. Choosing 24 and confirming then commits 18~~24, without restoring the old start.

Locking an endpoint after editing its draft does not authorize that draft to replace the committed endpoint. Confirmation stays disabled while that locked draft differs from the model. Unlocking preserves the draft and restores confirmation, but does not itself submit; explicitly confirm to commit.

An inverted candidate that would move a locked endpoint must be rejected before it changes a nested calendar draft. The committed range and displayed draft remain unchanged; a subsequent valid choice can still be confirmed. Range sorting must never silently relocate a locked endpoint.

This demo explicitly sets disable-confirm=false. With one locked endpoint, a single date choice edits only the unlocked endpoint instead of starting a new two-click range. With both locked, date candidates expose disabled semantics and confirmation is unavailable; unlocking restores editing without submitting.

Use disabled=[startLocked, endLocked] to retain a committed endpoint while editing the other draft. Confirmation writes the model; changing locks alone does not submit. Locking both endpoints blocks selection. This standalone panel does not demonstrate popup cancellation.

```demo
../example/demos/en-US/endpoint-lock.vue
```

### Responsive range panels

Resize the preview container and compare the number and layout of calendar panels. Editing the start and end values remains independent of the responsive layout.

```demo
../../date/example/demos/en-US/responsive-panels.vue
```

### Readonly

```demo
../example/demos/en-US/picker-readonly.vue
```

### Calendar Mode

Standalone panels use `presentation="calendar | picker"` to switch between calendar and wheels. The example also supports date-time ranges. Switching content modes preserves the selection; date and date-time selections are stored separately.

```demo
../example/demos/en-US/picker-calendar.vue
```

### Date Time Range

The default grouping is `part`. Set `range-grouping="endpoint"` to switch endpoints at the top. Choose **By date and time**, then tap the start and end dates on the same calendar. Tap the clock button at the bottom to adjust both times.

```demo
../example/demos/en-US/picker-date-time.vue
```

### Year / Month Range

```demo
../example/demos/en-US/picker-type.vue
```

## Reading direction

Range values remain `[start, end]`; changing reading direction does not swap endpoints or commit drafts. Calendar range connections and boundary radii follow reading direction. In paged grids, Left/Right moves focus visually and Up/Down preserves date-row order. Maple endpoint editing and continuous range highlighting use different rendering paths. Popovers inherit the field's source direction.

## API

### DateRangePicker Props

| Prop | Description | Type | Default behavior |
| --- | --- | --- | --- |
| `abbreviation` | Use abbreviated month-grid names; false uses full month names | `boolean` | `true` |
| `date-fields` | Date wheel columns in display order, e.g. `['month', 'day']` for month and day. | `readonly DatePickerField[]`<br>`DatePickerField: 'month' \| 'year' \| 'day'` | Based on `type` |
| `date-picker-props` | Allowlisted internal range-calendar presentation, excluding owned root state | `DateRangeCalendarOptions` | `{}` |
| `day-start-of-week` | First day of week for calendars, an integer from 0 to 6 | `DateWeekStart` | `0` |
| `default-picker-value` | Initial calendar viewport, read once; selected values take precedence over the current date | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-value` | Initial uncontrolled value, read only at creation | `(DateValue \| undefined)[]` | `undefined` |
| `disable-confirm` | Commit on selection; false retains draft for confirmation | `boolean` | `true` |
| `disabled` | Disable all or lock start/end separately; fields inherit FormItem/Form when unset | `boolean \| boolean[]` | `false` |
| `disabled-date` | Return true to disable the date; side is start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | Return disabled hour/minute/second lists for a date and endpoint | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `elevation` | Panel elevation; false disables its shadow | `boolean \| number` | `false` |
| `empty-value` | Value written on clear, or a function returning it. Defaults to `[]` when omitted | `(DateValue \| undefined)[] \| null \| (() => (DateValue \| undefined)[] \| null \| undefined)` | `undefined` |
| `format` | Display/text-input format; a function only formats without reverse text parsing | `string \| ((date: Date) => string)` | From precision/time settings |
| `interactive-mode` | Maple calendar viewport mode, independent of field editing mode | `page \| scroll \| line` | `page` |
| `max` | Inclusive maximum; a supplied invalid boundary is not silently ignored | `DateValue` | `undefined` |
| `min` | Inclusive minimum; a supplied invalid boundary is not silently ignored | `DateValue` | `undefined` |
| `model-value` | External date value; undefined is uncontrolled, null is explicitly empty | `(DateValue \| undefined)[] \| null` | `undefined` |
| `picker-props` | Maple date/time wheel presentation options, excluding the root model/rules | `DateWheelOptions` | `{}` |
| `picker-value` | Controlled calendar viewport, separate from selection; range viewports contain two dates | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `presentation` | Maple standalone-panel presentation | `calendar \| picker \| calendarPicker` | `calendarPicker` |
| `preview-shortcut` | Preview shortcuts on hover/focus without committing | `boolean` | `true` |
| `readonly` | Readonly panel without candidate changes or commits | `boolean` | `false` |
| `shortcuts` | Shortcuts with values or on-demand synchronous value factories, optional format/disabled | `DateShortcut[]` | `[]` |
| `show-current` | Highlight the current date without changing selection or model | `boolean` | `true` |
| `show-now-button` | Show Now to stage the current date or time for the active endpoint | `boolean` | `true` |
| `show-time` | Enable time precision/selection, with visible precision controlled by format | `boolean` | `false` |
| `time-fields` | Time wheel columns in display order when `show-time` is enabled. Both endpoints use the same columns. | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | Hour, minute, second |
| `time-zone` | IANA time zone; an invalid zone does not fall back to a valid selectable value | `string` | System local time zone |
| `range-grouping` | Date and date-time range grouping. endpoint edits the date and time of each endpoint. part selects both dates on one calendar and both times on one panel. The default is `part`. In part mode the time wheels have start/end captions. In endpoint mode the header switches endpoints. | `endpoint \| part` | `part` |
| `exchange-time` | Swap reversed panel dates. True swaps times too; false retains endpoint times | `boolean` | Swap dates only on the shared calendar |
| `type` | Date precision | `date \| month \| year \| week \| quarter` | `date` |
| `use-virtual-scroll` | Use virtual rendering for the Maple scroll viewport | `boolean` | `true` |
| `value-format` | Serialized model format: Date, timestamp or format tokens, independent of display format | `string` | From precision/time settings |

### DateRangePicker Events

| Event | When it fires | Listener arguments |
| --- | --- | --- |
| `update:modelValue` | Requests a v-model update when a value is committed. | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | The committed value changes. | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `select` | The user selects a candidate and updates the draft. | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `confirm` | A valid selection is confirmed. | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `update:pickerValue` | Calendar navigation requests an updated viewport. | `value: (Date \| string \| number)[]` |
| `picker-value-change` | The visible calendar dates change. | `value: (Date \| string \| number)[], dates: (Date \| undefined)[], texts: string[]` |
| `select-shortcut` | A shortcut is accepted. The argument is the original shortcut item. | `shortcut: NonNullable<DateRangePickerProps['shortcuts']>[number]` |

The listener receives separate arguments: `value` follows `value-format`, `dates` contains parsed dates and `texts` contains display text formatted with `format`. Range arrays are in start/end order.

### DateRangePicker Slots

| Name | Description | Arguments |
| --------- | -------------- | ---- |
| `actions` | Replace the footer buttons. Bind the confirm button to `disabled` and `confirm()`, and the Now button to `nowDisabled` and `selectNow()`. | `{ confirm, disabled, selectNow, nowDisabled }` |
| `extra` | Add content above the footer buttons | — |

### DateRange Props

Use `:placeholder="['Start', 'End']"` to set each endpoint’s placeholder.

When FormItem's `for` explicitly targets one input, unnamed range endpoints use the form label together with localized start/end names. Explicit accessible names supplied on the field take precedence. Older custom locales can provide `fieldPresentation.rangeStart` and `fieldPresentation.rangeEnd`; when absent, the existing date or time start/end labels are used.

| Prop | Description | Type | Default behavior |
| --- | --- | --- | --- |
| `before-commit` | Explicit field-save guard using payload, done and context | `BeforeFieldCommit` | `undefined` |
| `blur-color` | Color while unfocused | `string` | Theme default |
| `clearable` | Allow clearing with disabled, readonly and pending guards | `boolean` | `true` |
| `date-fields` | Date wheel columns in display order, e.g. `['month', 'day']` for month and day. | `readonly DatePickerField[]`<br>`DatePickerField: 'month' \| 'year' \| 'day'` | Based on `type` |
| `date-picker-props` | Allowlisted internal range-calendar presentation, excluding owned root state | `DateRangeCalendarOptions` | `{}` |
| `shortcuts` | Shortcuts with values or on-demand synchronous value factories, optional format/disabled | `DateShortcut[]` | `[]` |
| `preview-shortcut` | Preview shortcuts on hover/focus without committing | `boolean` | `true` |
| `picker-value` | Controlled calendar viewport, separate from selection; range viewports contain two dates | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-picker-value` | Initial calendar viewport, read once; selected values take precedence over the current date | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `day-start-of-week` | First day of week for calendars, an integer from 0 to 6 | `DateWeekStart` | `0` |
| `abbreviation` | Use abbreviated month-grid names; false uses full month names | `boolean` | `true` |
| `show-current` | Highlight the current date without changing selection or model | `boolean` | `true` |
| `elevation` | Panel elevation; false disables its shadow | `boolean \| number` | `false` |
| `default-open` | Initial uncontrolled opening, read only at creation | `boolean` | `false` |
| `default-value` | Initial uncontrolled value, read only at creation | `(DateValue \| undefined)[]` | `undefined` |
| `disable-confirm` | Commit on selection; false retains draft for confirmation | `boolean` | `false` |
| `disabled` | Disable all or lock start/end separately; fields inherit FormItem/Form when unset | `boolean \| boolean[]` | Inherited, finally false |
| `disabled-date` | Return true to disable the date; side is start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | Return disabled hour/minute/second lists for a date and endpoint | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `edit-mode` | Field editing mode, inherited from FormItem/Form when unset | `FieldEditMode`<br>`'direct' \| 'popup'` | Inherited, finally popup |
| `empty-text` | Empty text in read-pretty mode | `string` | Inherited, finally '-' |
| `empty-value` | Value written on clear, or a function returning it. Defaults to `[]` when omitted | `(DateValue \| undefined)[] \| null \| (() => (DateValue \| undefined)[] \| null \| undefined)` | `undefined` |
| `empty-values` | Empty-value recognition list, replaced rather than merged. [Empty value rules](/en-US/guide/empty-values/) | `readonly unknown[]` | Inherited/family default |
| `error` | Field error presentation, inherited when unset | `boolean` | Inherited, finally false |
| `focus-color` | Color while focused | `string` | Theme default |
| `format` | Display/text-input format; a function only formats without reverse text parsing | `string \| ((date: Date) => string)` | From precision/time settings |
| `hint` | Floating placeholder hint, suppressed by an outer Form label | `boolean` | `false` |
| `input-editable` | Allow text input without removing panel selection | `boolean` | `true` |
| `interactive-mode` | Maple calendar viewport mode, independent of field editing mode | `page \| scroll \| line` | `page` |
| `line` | Show the field border or underline | `boolean` | `true` |
| `loading` | Manual loading feedback, independent of event return values | `boolean` | `false` |
| `loading-mode` | Loading indicator style. Use default for the spinner or line for a progress line beneath the field. Loading does not implicitly disable editing or change readonly. Set those states separately. | `default \| line` | default |
| `max` | Inclusive maximum; a supplied invalid boundary is not silently ignored | `DateValue` | `undefined` |
| `min` | Inclusive minimum; a supplied invalid boundary is not silently ignored | `DateValue` | `undefined` |
| `model-value` | External date value; undefined is uncontrolled, null is explicitly empty | `(DateValue \| undefined)[] \| null` | `undefined` |
| `open` | Controlled field editor opening | `boolean` | `undefined` |
| `open-trigger-target` | Open by field or icon click, without restricting keyboard opening | `field \| icon` | field |
| `panel-type` | Maple field panel presentation, independent of editMode | `calendar \| picker \| calendarPicker` | `calendar` |
| `picker-props` | Maple date/time wheel presentation options, excluding the root model/rules | `DateWheelOptions` | `{}` |
| `placeholder` | An empty popup reference shows one string prompt. Arrays configure each endpoint. Defaults follow Locale | `string \| string[]` | `undefined` |
| `popup-container` | Editor container; false renders in place | `PopupContainer` | Shared container default |
| `popup-props` | Trigger presentation options, filtering owned state/model/rules/control listeners at runtime | `Record<string, unknown>` | `{}` |
| `read-pretty` | Read-pretty presentation without an editor, independent of readonly | `boolean` | Inherited, finally false |
| `readonly` | Readonly; fields allow focus/copy without value changes or opening editing | `boolean` | Inherited, finally false |
| `separator` | Separator text for joined/range display, including an empty string | `string` | ` ~ ` |
| `show-now-button` | Show Now to stage the current date or time for the active endpoint | `boolean` | `true` |
| `show-time` | Enable time precision/selection, with visible precision controlled by format | `boolean` | `false` |
| `size` | Five sizes, following field Form inheritance | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | Inherited, finally md |
| `text-color` | Content text color | `string` | Theme default |
| `time-fields` | Time wheel columns in display order when `show-time` is enabled. Both endpoints use the same columns. | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | Hour, minute, second |
| `time-zone` | IANA time zone; an invalid zone does not fall back to a valid selectable value | `string` | System local time zone |
| `range-grouping` | Date and date-time range grouping. endpoint edits the date and time of each endpoint. part selects both dates on one calendar and both times on one panel. The default is `part`. In part mode the time wheels have start/end captions. In endpoint mode the header switches endpoints. | `endpoint \| part` | `part` |
| `exchange-time` | Swap reversed panel dates. True swaps times too; false retains endpoint times | `boolean` | Swap dates only on the shared calendar |
| `type` | Date precision | `date \| month \| year \| week \| quarter` | `date` |
| `use-virtual-scroll` | Use virtual rendering for the Maple scroll viewport | `boolean` | `true` |
| `value-format` | Serialized model format: Date, timestamp or format tokens, independent of display format | `string` | From precision/time settings |
| `variant` | Field appearance | `filled \| outline \| standard` | `outline` |

### DateRange Events

| Event | When it fires | Listener arguments |
| --- | --- | --- |
| `update:modelValue` | Requests a v-model update when a value is committed. | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | The committed value changes. | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `select` | The user selects a candidate and updates the draft. | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `update:pickerValue` | Calendar navigation requests an updated viewport. | `value: (Date \| string \| number)[]` |
| `picker-value-change` | The visible calendar dates change. | `value: (Date \| string \| number)[], dates: (Date \| undefined)[], texts: string[]` |
| `select-shortcut` | A shortcut is accepted. The argument is the original shortcut item. | `shortcut: NonNullable<DateRangeProps['shortcuts']>[number]` |
| `clear` | The user clears the field. | None |
| `click` | The user clicks the field trigger. | `event: Event` |
| `focus` | Focus enters the field. | None |
| `blur` | Focus leaves the field. | None |
| `update:open` | Requests an update to v-model:open. | `open: boolean` |
| `open-change` | Opening or closing is requested. | `open: boolean` |

The listener receives separate arguments: `value` follows `value-format`, `dates` contains parsed dates and `texts` contains display text formatted with `format`. Range arrays are in start/end order. Clearing to `[]` gives `change([], [], [])`; clearing to `null` gives `change(null, undefined, '')`.

### DateRange Slots

| Name | Description | Parameters |
| --- | --- | --- |
| `selected` | Customize the displayed range | — |
| `separator` | Customize the separator between dates | — |
| `prefix` | Add content before the dates | — |
| `suffix` | Add content after the dates | — |
| `read` | Customize the range in read-pretty mode | `{ value, text }` |
| `suffix-icon` | Customize the expand icon in direct mode | `{ focus, popupOpen }` |
| `clear-icon` | Customize the clear button and call `clear` on click | `{ clear }` |
| `extra` | Add content above the footer buttons | — |

### DateRange Methods

| Method | Description | Arguments | Returns |
| ------- | ---- | ---- | ------ |
| `focus` | Focus an endpoint. Defaults to the start date. | `index?: number` (0 for start, 1 for end) | `void` |
| `blur` | Blur | `-` | `-` |

## Types

```ts
import {
  DateRange,
  DateRangePicker,
  type DateRangeProps,
  type DateRangeInstance,
  type DateRangePickerProps,
  type DateRangePickerInstance,
} from '@maple-design/ui-vue'
```

## CSS Variables

This page lists the variables specific to the range field and panel. For shared calendar styles, see [Date CSS variables](/en-US/components/date/#css-variables).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-date-range-picker-background` | `var(--mp-sys-color-surface-overlay)` | `background`, `background-color`, `background-image` |
| `--mp-date-range-picker-border-radius` | `var(--mp-date-picker-border-radius, 4px)` | `border-radius` |
| `--mp-date-range-picker-column-label-color` | `var(--mp-color-text-3)` | `color` |
| `--mp-date-range-picker-column-label-font-size` | `var(--mp-internal-temporal-panel-column-label-font-size)` | `font-size` |
| `--mp-date-range-picker-column-label-height` | `var(--mp-internal-temporal-panel-column-label-height)` | `height` |
| `--mp-date-range-picker-quick-time-width` | `var(--mp-internal-temporal-panel-quick-time-width)` | `flex`, `width` |
| `--mp-date-range-picker-summary-active-background` | `var(--mp-internal-temporal-panel-summary-active-background)` | `background` |
| `--mp-date-range-picker-summary-background` | `var(--mp-internal-temporal-panel-summary-background)` | `background` |
| `--mp-date-range-picker-summary-touch-height` | `var(--mp-internal-temporal-panel-touch-height)` | `min-height` |
| `--mp-date-range-picker-value-active-color` | `var(--mp-internal-temporal-panel-summary-active-color)` | `color` |
| `--mp-date-range-picker-value-date-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-date-range-picker-values-font-weight` | `500` | `font-weight` |
| `--mp-date-range-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-date-range-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-date-range-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-date-range-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-date-range-picker-background: var(--mp-sys-color-surface-overlay);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
