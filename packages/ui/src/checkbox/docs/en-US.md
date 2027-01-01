# Checkbox

Standalone Checkbox modelValue is a boolean checked state, or an array of selected option values in array mode. The value prop identifies this option; it is not the checked state. CheckboxGroup modelValue is the selected values array. defaultValue initializes uncontrolled state only and does not write into the parent.

### Intro

Basic demos follow the site language without changing business values or selection. Group demos cover accepted/rejected updates, readonly state and asynchronous option labels; removing options does not clear the model. Use `direction="column"` on the outer Space and `orientation="vertical"` on the choice group itself.

A group of options for multiple choices.

## Basic examples

### Basic Usage

```demo
../example/demos/en-US/basic-usage.vue
```

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

```demo
../example/demos/appearance-lab.en-US.vue
```

## Groups and layout

### Option declaration comparison

Compare child-component declarations with options data. Both use a group model; field mapping and asynchronous data are separate.

<details>
<summary>Configuration details and limits</summary>

#### Options API

Setting child elements via the `options` prop.

</details>

```demo
../example/demos/en-US/group-declaration-comparison.vue
```

### Group state and readonly

A defined `model-value` is controlled: rejected updates do not change the selection. `default-value` initializes uncontrolled state only. Only Group emits `update:model-value → change(value, event?)` and notifies FormItem once; children do not duplicate these notifications.
Group inherits `disabled`, `readonly` and `status` from the form when omitted. An explicit value (such as `false` or `'default'`) overrides the form; children cannot bypass a locked group.

```demo
../example/demos/en-US/group-state.vue
```

### Vertical Direction

Checkbox labels and groups follow source dir without reversing value arrays. Space keeps its toggle meaning; disabled and readonly behavior remains effective. Changing direction does not select or clear options.

```demo
../example/demos/en-US/vertical.vue
```

## Options and value model

### Standalone values and methods


Checkbox boolean models emit booleans. Array models add/remove the option value without mutating the input array. indeterminate is presentation-only and must be derived by the application.
Use `default-value` only to initialize uncontrolled state. Rejected controlled proposals preserve the current selection. The event order is `update:model-value → change(value, event?)`; imperative calls have no native event.
Methods are `toggle(checked?: boolean)`, `focus(options?)` and `blur()`. Disabled controls cannot select or focus; readonly controls can focus but cannot change value. Enter on keydown and Space on keyup activate only the local control. Repeated Enter is ignored; blur/deactivation cancels pending Space activation.

```demo
../example/demos/en-US/control-value.vue
```

### Option data and labels

Both libraries accept primitive options or objects. `field-names` maps `label/value/disabled/readonly/indeterminate`; read-only options remain focusable but cannot change the value. Checkbox indeterminate is presentation only.
The `label` slot receives `{ data, checked }` and takes precedence over a label render function `(data, checked) => VNodeChild`. Data is normalized and retains business fields; source objects are not mutated. Missing labels fall back to the value's text.
Providing `options` replaces the default slot, including `[]`; omit it to use the default slot. Values must be strings, finite numbers or booleans; missing/invalid values and duplicate values of the same type are skipped (first occurrence wins). `false`, `0`, `''` and `'0'` remain distinct. Option changes never rewrite the model.
CheckboxGroup uses `(string | number | boolean)[]`; `max` is a number (use `:max="2"`).

```demo
../example/demos/en-US/option-data.vue
```

### Custom Fields

Customize the format of the data in `options` through the `field-names` attribute.

```demo
../example/demos/en-US/custom-fields.vue
```

### Set State Value

```demo
../example/demos/en-US/set-state.vue
```

## Selection and bulk actions

### Maximum Number Of Checked


In a checkbox group, you can limit the maximum number of selections by setting `max`.

> For form validation of checkbox and checkbox group, please use the [FormItem component](/en-US/form-item/).

```demo
../example/demos/en-US/max.vue
```

### Indeterminate

```demo
../example/demos/en-US/indeterminate.vue
```

### Group bulk methods

Both libraries expose `checkAll()` and `inverseAll()`, returning a detached array. They operate on mounted, editable children only and preserve selected disabled, read-only or unloaded values. A duplicate value is locked if any child with that value is locked.
`checkAll` preserves the existing model order and appends missing values in current DOM order; `inverseAll` removes editable selected values before adding previously unselected values. Both enforce `max` without pruning external over-limit values.
Controlled groups return proposals and require parent updates; rejected proposals are not saved. Disabled/read-only groups return a copy of the current value. Actual changes notify `update:model-value → change(value, undefined) → FormItem` once; no-op calls stay silent.
Reordering, mounting, unmounting and KeepAlive activation are read correctly; call methods after `nextTick` when the rendered children change.

```demo
../example/demos/en-US/group-methods.vue
```

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for agreement and independent checks. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

Set `edit-mode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

`before-commit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open / default-open / update:open` control the editor. `#read="{ value, text }"` customizes read content. See the unified field presentation examples in Form.

`empty-value` accepts explicit `null` (or `() => null`). Clearing publishes `null` unchanged; omitted values preserve the existing default. Editors render `null` as blank without converting ordinary empty-string input to `null`. In popup editing, clearing changes the draft; confirm commits it and cancel preserves the original model.

The `options` prop accepts an array or `(query, { signal }) => array/Promise`. The component manages loading, cancellation and stale-result isolation; failures emit load-error. Single/multiple groups initialize with an empty-string query, searchable fields reload when the query changes, and root loading for tree fields remains independent of existing load-more child loading.

Public focus/blur methods are callable from initial mount. Focus opens an editable deferred editor and targets it after readiness; disabled, readonly, or reading fields do not open. Blur only blurs the current target without reopening. Stored methods never bind an old editor; closure, mode changes, deactivation, or unmount cancel queued calls.

CheckboxGroup checkAll/inverseAll change values only through an active editor. When a deferred editor is closed, deactivated, or unmounted, calls return an independent array copy of the current business value without opening the editor or publishing model changes.

```demo
../example/demos/state-lab.en-US.vue
```

## Control and slot customization

### Native controls and appearance


Both libraries use independently copied native checkbox and label bodies. Tab focuses, Space/Enter toggles. A readonly control stays focusable; a disabled control is not focusable. The native input exposes the mixed state through its `indeterminate` property after hydration; the component manages the native checked state and ignores a supplied `aria-checked`. The server-rendered first view cannot guarantee that assistive technologies receive the mixed state. A label click triggers one activation. Use aria-label when no visible label is supplied; name is forwarded to native inputs and inherited from the group.

The icon-size prop is a pixel number or CSS length string, not a ComponentSize preset. The default control size is 14px in Cedar and 24px in Maple. Instance colors apply to ordinary states; error and disabled colors take precedence. The checkbox slot overrides the whole visual control (including the group's checkbox slot), while checked-icon, unchecked-icon and indeterminate-icon replace only each icon. These slots are decorative: do not put independent focusable controls inside them.

```demo
../example/demos/en-US/native-control.vue
```

### Modify The Icon And Color

```demo
../example/demos/en-US/set-style.vue
```

### Custom control slot

Replace the appearance while retaining the same value model and keyboard interaction.

```demo
../example/demos/en-US/custom-control.vue
```

## Async options

### Asynchronous options

Enable manual responses to create local Promises and resolve the oldest or newest load in either order. The demo loader uses a version guard: obsolete responses cannot finish a newer load, clear selections, release a `max=2` slot, or increment user changes. Removing options invalidates in-flight results; a fresh load reflects the retained model. Deactivation or unmount settles waiting jobs and cancels timers. This is demo business logic, not automatic network-race handling by the component; no external service is used.

Loading/removing options or updating the external value never emits reverse updates. Selected values absent from the current options are retained. This demo simulates a request with an 800ms local delay; removing options while loading cancels the pending result so stale options do not reappear. The selected remote value occupies one slot; selecting Device A reaches `max=2` and disables Device B. Deselecting either item frees a slot. External over-limit values are not truncated.

Use Space or Enter on existing options while waiting. Reloading the same values preserves keyboard focus and the latest selection. Keep the loading-status node stable to avoid remounting the group; deselecting an item still frees a slot for another choice.

```demo
../example/demos/en-US/async-options.vue
```

## Native input attributes and keyboard cancellation

Native `id`, `form`, `required`, constraints, aria/data attributes and keyboard listeners belong to the actual input. Class/`style` and other shell attributes remain on the label. Generated native IDs are stable and unique, and an external label can target an explicit `id`. HTML `required` participates in native browser `form` validation, separately from Form business rules.

Once / Capture / Passive native listener modifiers stay on the input rather than firing from interactive slot children. Native preventDefault can veto Enter / Space activation and RadioGroup arrow navigation; canceled Space leaves no delayed release action. Checked, disabled, input type and group Tab navigation remain component-managed.

The nullable Checkbox model is preserved. checked in default / checkbox slots is always boolean, with null shown as false; rendering alone never proposes a new model.

## API

### Checkbox Props

| Prop | Description | Type | Default |
| ---------------------- | ---------------------------------- | ------------------------ | --------- |
| model-value (v-model) | Controlled value | boolean \| (string \| number \| boolean)[] \| null | undefined |
| default-value | Initial uncontrolled value | boolean \| (string \| number \| boolean)[] \| null | false |
| value | Option identifier in array/group mode | string\|number\|boolean | true |
| variant | Checkbox visual variant; group takes precedence | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| size | Segment control size; inherits group or form when omitted | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | undefined |
| status | Semantic status color; inherits group when omitted | `SemanticStatus` | undefined |
| disabled | Disabled state; inherits from the form/group when omitted | boolean | undefined |
| readonly | Readonly state; inherits from the form/group when omitted | boolean | undefined |
| indeterminate | Whether to display an indeterminate state | boolean | false |
| checked-color | Instance checked color; error/disabled states take precedence | string | undefined |
| unchecked-color | Instance unchecked color; error/disabled states take precedence | string | undefined |
| icon-size | Positive length; invalid values diagnose and fall back to the theme Numbers are pixels, including positive fractions. | number \| string | undefined |
| ripple | Whether to enable ripple feedback | boolean | true |
| uninject-group-context | Ignore surrounding CheckboxGroup; form state still applies Read on mount. Remount the field to change its group membership. | boolean | false |
| name | Native field name; inherits from Group when omitted | string | undefined |
| aria-label | Accessible name when no visible label exists | string | undefined |
| edit-mode | Editing mode, inherited from FormItem and Form | `'direct' \| 'popup'` | `'direct'` |
| read-pretty | Independent read presentation; explicit false overrides the parent | `boolean` | `false` |
| clearable | Deferred editor clearing; does not change native deselection | `boolean` | `false` |
| empty-value | Explicit presentation clear output; does not control native unchecking | `boolean \| (string \| number \| boolean)[] \| null \| (() => boolean \| (string \| number \| boolean)[] \| null)` | `false` |
| empty-values | Empty-value recognition; field takes precedence over FormItem and Form. [Empty value rules](/en-US/guide/empty-values/) | `readonly unknown[]` | `-` |
| empty-text | Read empty text; an explicit empty string is valid | `string` | `'-'` |
| before-commit | Guard before saving a deferred edit; return a boolean or Promise, or complete via done | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |
| open | Controlled editor visibility, separate from native input focus | `boolean` | `-` |
| default-open | Initial visibility of an uncontrolled editor | `boolean` | `false` |
| popup-container | Editor mount container | `string \| HTMLElement \| false` | `-` |

### CheckboxGroup Props

During an explicit options request both group roots announce aria-busy and emit one load-error on failure. No loading prop or extra graphic is added, and loading/failure never proposes a new model.

| Prop | Description | Type | Default |
| --------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------ |
| model-value (v-model) | Controlled value | (string \| number \| boolean)[] \| null | undefined |
| default-value | Initial uncontrolled value | (string \| number \| boolean)[] | [] |
| max | Maximum selection count Zero prevents new selections and preserves existing checked values. | number | undefined |
| variant | Group visual variant | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| size | Group segment size; inherits form when omitted | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | undefined |
| status | Semantic status color for checked items | `SemanticStatus` | undefined |
| options | Options; replaces default slot when supplied | Array<string \| number \| boolean \| CheckboxOption \| Record<string, unknown>> / `(query, { signal }) => Array / Promise` | `undefined` |
| orientation | Horizontal/vertical arrangement of checkbox-group options, default horizontal; not text reading direction | Orientation<br>`'horizontal' \| 'vertical'` | 'horizontal' |
| block | Whether to stretch to the parent width; equal-width items in horizontal segmented variants | boolean | false |
| disabled | Disabled state; inherits from the form/group when omitted | boolean | undefined |
| readonly | Readonly state; inherits from the form/group when omitted | boolean | undefined |
| field-names | Option field mapping | ChoiceFieldNames | undefined |
| name | Native input name within the group | string | undefined |
| aria-label | Accessible group name | string | undefined |
| edit-mode | Editing mode, inherited from FormItem and Form | `'direct' \| 'popup'` | `'direct'` |
| read-pretty | Independent read presentation; explicit false overrides the parent | `boolean` | `false` |
| clearable | Deferred editor clearing; does not change native deselection | `boolean` | `false` |
| empty-value | Explicit presentation clear output; does not control native unchecking | `(string \| number \| boolean)[] \| null \| (() => (string \| number \| boolean)[] \| null)` | `[]` |
| empty-values | Empty-value recognition; field takes precedence over FormItem and Form | `readonly unknown[]` | `-` |
| empty-text | Read empty text; an explicit empty string is valid | `string` | `'-'` |
| before-commit | Guard before saving a deferred edit; return a boolean or Promise, or complete via done | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |
| open | Controlled editor visibility, separate from native input focus | `boolean` | `-` |
| default-open | Initial visibility of an uncontrolled editor | `boolean` | `false` |
| popup-container | Editor mount container | `string \| HTMLElement \| false` | `-` |

### Checkbox Methods

| Method | Description | Arguments | Returns |
| ------ | --------------------------- | ---------------------- | ------ |
| toggle | Request a selection; obeys disabled/readonly | checked?: boolean | void |
| focus | Focus the control | options?: FocusOptions | void |
| blur | Blur the control | - | void |

### CheckboxGroup Methods

| Method | Arguments | Returns |
| ---------- | ---- | ------------- |
| checkAll | - | (string \| number \| boolean)[] |
| inverseAll | - | (string \| number \| boolean)[] |

### Checkbox Events

| Event | Description | Arguments |
| ------------------ | ---------------- | ----------------------------------- |
| update:modelValue | Proposes a new value | value: boolean \| (string \| number \| boolean)[] \| null |
| change | Value change | value: boolean \| (string \| number \| boolean)[] \| null, event?: Event |
| click | Click; not emitted while disabled | event: MouseEvent |
| focus | Focus | event: FocusEvent |
| blur | Blur | event: FocusEvent |
| update:open | Controlled editor visibility update | open: boolean |
| open-change | Actual editor visibility change | open: boolean |

### CheckboxGroup Events

| Event | Description | Arguments |
| ------------------ | --------------------------- | -------------------------------------------------- |
| update:modelValue | Proposes a new value | value: (string \| number \| boolean)[] \| null |
| change | Value change proposal | value: (string \| number \| boolean)[] \| null, event?: Event |
| update:open | Controlled editor visibility update | open: boolean |
| open-change | Actual editor visibility change | open: boolean |
| load-error | Explicit option loading failed; does not change the model | error: unknown |

### Checkbox Slots

| Slot | Description | Prop |
| ------------------ | ------------------ | ----------------------------------------------------------- |
| checkbox | Customize the complete control appearance | checked: boolean, disabled: boolean, indeterminate: boolean |
| checked-icon | Checked icon | - |
| unchecked-icon | Unchecked icon | - |
| indeterminate-icon | Half icon | - |
| default | Label | checked: boolean |
| read | Custom read content, taking precedence over empty-text | value: boolean \| (string \| number \| boolean)[] \| null, text: string |

### CheckboxGroup Slots

| Slot | Description | Prop |
| -------- | ----------------- | -------------------------------------- |
| checkbox | Custom checkbox | checked: boolean<br/>disabled: boolean<br/>indeterminate: boolean |
| label | Checkbox label content | data: CheckboxOption, checked: boolean |
| read | Custom read content, taking precedence over empty-text | value: (string \| number \| boolean)[] \| null, text: string |
| default | Native child options when options is omitted | - |

## Types

```ts
import {
  Checkbox,
  CheckboxGroup,
  type CheckboxProps,
  type CheckboxInstance,
  type CheckboxGroupProps,
  type CheckboxGroupInstance,
} from '@maple-design/ui-vue'
```

### CheckboxOption

| Field | Description | Type |
| ------------- | -------------- | -------------------------------------------------------------------- |
| value | Option identity | string \| number \| boolean |
| label | Label or render function | VNodeChild \| (data: CheckboxOption, checked: boolean) => VNodeChild |
| disabled | Disable interaction | boolean |
| readonly | Read-only interaction | boolean |
| indeterminate | Display-only indeterminate state | boolean |

### ChoiceFieldNames

`{ label?: string; value?: string; disabled?: string; readonly?: string; indeterminate?: string }`

Public types: `CheckboxOption`, `ChoiceFieldNames`, `CheckboxSlots` and `CheckboxGroupSlots`, consistently exported from root and subentries.

Public method types: `CheckboxExpose`, `CheckboxGroupExpose`; `CheckboxGroupInstance` includes these methods.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-checkbox-action-padding` | `6px` | `padding` |
| `--mp-checkbox-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-checkbox-control-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-checkbox-control-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-checkbox-control-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-checkbox-control-color` | `var(--mp-sys-color-border-default)` | `border-color`, `color` |
| `--mp-checkbox-control-color-checked` | `var(--mp-sys-color-accent)` | `background`, `border-color`, `color` |
| `--mp-checkbox-control-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-checkbox-control-color-error` | `var(--mp-sys-color-content-danger)` | `border-color`, `box-shadow`, `color` |
| `--mp-checkbox-control-size` | `24px` | `height`, `width` |
| `--mp-checkbox-group-gap` | `0` | `gap` |
| `--mp-checkbox-label-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-checkbox-label-gap` | `0` | `margin-inline-start` |
| `--mp-checkbox-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-checkbox-label-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-checkbox-mark-color` | `var(--mp-sys-color-content-on-dark)` | `background-color`, `color` |
| `--mp-checkbox-outline-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-checkbox-segment-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-checkbox-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `background-color`, `color` |
| `--mp-checkbox-status-default-color` | `var(--mp-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `background-color`, `color` |
| `--mp-checkbox-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `background-color`, `color` |
| `--mp-checkbox-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `background-color`, `color` |
| `--mp-checkbox-status-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `background-color`, `color` |
| `--mp-checkbox-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `background-color`, `color` |
| `--mp-checkbox-status-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `background-color`, `color` |
| `--mp-checkbox-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `background-color`, `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-checkbox-action-padding: 6px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Reduced motion

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside slots.
