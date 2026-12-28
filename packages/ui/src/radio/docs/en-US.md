# Radio

Basic demos follow the site language without changing business values or selection. Group demos cover accepted/rejected updates, readonly state and asynchronous option labels; removing options does not clear the model. Use `direction="column"` on the outer Space and `orientation="vertical"` on the choice group itself.

Single selection among multiple options.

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

### Disabled


```demo
../example/demos/en-US/disabled.vue
```

### Readonly

```demo
../example/demos/en-US/readonly.vue
```

## Groups and layout

### Radio group declarations

Compare child and options declarations, then select items to inspect the group model.

<details>
<summary>Configuration details and limits</summary>

#### Options API

Setting child elements via the `options` prop.

</details>

```demo
../example/demos/en-US/group-declaration-comparison.vue
```

### Vertical Direction

Radio groups inherit source dir. Horizontal keys follow visible direction in RTL and skip disabled options; vertical keys and Home/End keep logical order. Radio and button variants retain one Tab entry. Changing direction does not change the selected value.

> For form validation of radio and radio group, please use the [FormItem component](/en-US/form-item/).

```demo
../example/demos/en-US/vertical.vue
```

### Group state and readonly

A defined `model-value` is controlled: rejected updates do not change the selection. `default-value` initializes uncontrolled state only. Only Group emits `update:model-value → change(value, event?)` and notifies FormItem once; children do not duplicate these notifications.
Native checked values, ARIA state and selection styles stay synchronized with the model. A rejected group selection restores both the previous and clicked inputs; label, Enter and Space activation each propose one update.
Group inherits `disabled`, `readonly` and `status` from the form when omitted. An explicit value (such as `false` or `'default'`) overrides the form; children cannot bypass a locked group.

```demo
../example/demos/en-US/group-state.vue
```

### Segment sizes

Both libraries support `variant="capsule"`, `variant="enclosed"`, and `variant="outline"`. RadioGroup supports `xs / sm / md / lg / xl`; size scales segment height, font size, padding, and proportional minimum width, not circular icons. Unset size inherits the form/global setting and finally defaults to md. The group variant takes precedence over its children.

```demo
../example/demos/en-US/button-sizes.vue
```

## Options and value model

### Standalone values and methods


Radio accepts string, number, boolean or null; null means unselected. Selecting an already selected radio does not deselect it; the parent can clear it with null.
Use `default-value` only to initialize uncontrolled state. Rejected controlled proposals preserve the current selection. The event order is `update:model-value → change(value, event?)`; imperative calls have no native event.
Methods are `select()`, `focus(options?)` and `blur()`. Disabled controls cannot select or focus; readonly controls can focus but cannot change value. Enter on keydown and Space on keyup activate only the local control. Repeated Enter is ignored; blur/deactivation cancels pending Space activation.

```demo
../example/demos/en-US/control-value.vue
```

### Option data and labels

Both libraries accept primitive options or objects. `field-names` maps `label/value/disabled/readonly/indeterminate`; read-only options remain focusable but cannot change the value. Checkbox indeterminate is presentation only.
The `label` slot receives `{ data, checked }` and takes precedence over a label render function `(data, checked) => VNodeChild`. Data is normalized and retains business fields; source objects are not mutated. Missing labels fall back to the value's text.
Providing `options` replaces the default slot, including `[]`; omit it to use the default slot. Values must be strings, finite numbers or booleans; missing/invalid values and duplicate values of the same type are skipped (first occurrence wins). `false`, `0`, `''` and `'0'` remain distinct. Option changes never rewrite the model.
RadioGroup defaults to `null` (no selection). Set `model-value` to `null` to clear; `''` is a valid option, not an empty-state marker.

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

## Interaction and keyboard

### Interaction states


Use this example for mutually exclusive choices. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

Set `edit-mode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

`before-commit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open / default-open / update:open` control the editor. `#read="{ value, text }"` customizes read content. See the unified field presentation examples in Form.

`empty-value` accepts explicit `null` (or `() => null`). Clearing publishes `null` unchanged; omitted values preserve the existing default. Editors render `null` as blank without converting ordinary empty-string input to `null`. In popup editing, clearing changes the draft; confirm commits it and cancel preserves the original model.

The `options` prop accepts an array or `(query, { signal }) => array/Promise`. The component manages loading, cancellation and stale-result isolation; failures emit load-error. Single/multiple groups initialize with an empty-string query, searchable fields reload when the query changes, and root loading for tree fields remains independent of existing load-more child loading.

Public focus/blur methods are callable from initial mount. Focus opens an editable deferred editor and targets it after readiness; disabled, readonly, or reading fields do not open. Blur only blurs the current target without reopening. Stored methods never bind an old editor; closure, mode changes, deactivation, or unmount cancel queued calls.

```demo
../example/demos/state-lab.en-US.vue
```

### Keyboard navigation

Tab enters the selected item, or the first enabled item. Arrow keys cycle; Home / End move to the first / last enabled item. Readonly items receive focus without changing the value. Navigation is local to the group and does not intercept embedded buttons.

```demo
../example/demos/en-US/keyboard-navigation.vue
```

## Control and content customization

### Native control and custom icons


Both libraries render a native radio input. Use name on the group for native form submission; aria-label addresses the input. Managed type, checked, disabled and tabindex are controlled by Radio. Icon slots replace only the icon; #radio replaces the complete visible content, so provide an accessible name.

```demo
../example/demos/en-US/native-control.vue
```

### Modify Icon And Color

```demo
../example/demos/en-US/set-style.vue
```

## Async options

### Asynchronous options

Enable Manual responses to start real local promises instead of the default timer. Load twice and resolve newest/oldest in either order: only the current request version may replace options or end loading. Removing options invalidates the outstanding version but preserves the selected business value; old tasks remain available to resolve manually. Applied/Ignored/Pending expose this behavior. Loading and responses do not count as user changes. Versioning and pending cleanup belong to this Demo's business loader, not an automatic Radio network-race guarantee; no external service is called.

Loading/removing options or updating the external value never emits reverse updates. Selected values absent from the current options are retained. Selecting the current value again does not emit change. false, zero and empty string retain their identity.

This demo simulates loading with an 800ms local delay. Set Device A or clear the selection while waiting: arriving options reflect the latest model without increasing the user-change count. Removing options while loading cancels the pending task so stale options do not reappear.

Arrow keys can still select existing options while loading. Reloading the same option values preserves focus. Keep the loading-status node stable to avoid remounting the group when the message changes; activating the current value again does not emit another change.

```demo
../example/demos/en-US/async-options.vue
```

## Native input attributes and keyboard cancellation

Native `id`, `form`, `required`, constraints, aria/data attributes and keyboard listeners belong to the actual input. Class/`style` and other shell attributes remain on the label. Generated native IDs are stable and unique, and an external label can target an explicit `id`. HTML `required` participates in native browser `form` validation, separately from Form business rules.

Once / Capture / Passive native listener modifiers stay on the input rather than firing from interactive slot children. Native preventDefault can veto Enter / Space activation and RadioGroup arrow navigation; canceled Space leaves no delayed release action. Checked, disabled, input type and group Tab navigation remain component-managed.

## Native attributes and appearance

| Component | Prop | Description | Type | Default |
| ------------------ | ----------- | ------------------------ | ------------------- | --------- |
| Radio / RadioGroup | name | Native field name; child overrides group | string | undefined |
| Radio | aria-label | Native control accessible name | string | undefined |

## API

### Radio Props

| Prop | Description | Type | Default |
| --------------------- | ------------------------------- | ------------------------- | --------- |
| model-value (v-model) | Controlled value | string \| number \| boolean \| null | undefined |
| default-value | Initial uncontrolled value | string \| number \| boolean \| null | null |
| value | Option `value` | `string\|number\|boolean` | `true` |
| variant | Radio variant | `'default'\|'capsule'\|'enclosed'\|'outline'` | `'default'` |
| size | Segment control size; inherits group or form when omitted | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | undefined |
| status | Semantic status color; inherits group when omitted | `SemanticStatus` | undefined |
| disabled | Disabled state; inherits from the form/group when omitted | boolean | undefined |
| readonly | Readonly state; inherits from the form/group when omitted | boolean | undefined |
| edit-mode | Editing mode, inherited from FormItem and Form | `'direct' \| 'popup'` | `'direct'` |
| read-pretty | Independent read presentation; explicit false overrides the parent | `boolean` | `false` |
| clearable | Deferred editor clearing; does not change native deselection | `boolean` | `false` |
| empty-value | Explicit presentation clear output; does not control native unchecking | `string \| number \| boolean \| null \| (() => string \| number \| boolean \| null)` | `null` |
| empty-values | Empty-value recognition; field takes precedence over FormItem and Form. [Empty value rules](/en-US/guide/empty-values/) | `readonly unknown[]` | `-` |
| empty-text | Read empty text; an explicit empty string is valid | `string` | `'-'` |
| before-commit | Guard before saving a deferred edit; return a boolean or Promise, or complete via done | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |
| open | Controlled editor visibility, separate from native input focus | `boolean` | `-` |
| default-open | Initial visibility of an uncontrolled editor | `boolean` | `false` |
| popup-container | Editor mount container | `string \| HTMLElement \| false` | `-` |
| checked-color | Instance checked color; error and disabled take precedence | string | undefined |
| unchecked-color | Instance unchecked color | string | undefined |
| icon-size | Positive length; invalid values diagnose and fall back to the theme Numbers are pixels, including positive fractions. | number \| string | undefined |
| ripple | Whether to enable ripple feedback | boolean | true |
| name | Native field name; inherits from Group when omitted | string | undefined |
| aria-label | Accessible name when no visible label exists | string | undefined |
| uninject-group-context | Choose group isolation at mount while retaining Form participation Read on mount. Remount the field to change its group membership. | boolean | false |

### RadioGroup Props

During an explicit options request both group roots announce aria-busy and emit one load-error on failure. No loading prop or extra graphic is added, and loading/failure never proposes a new model.

| Prop | Description | Type | Default |
| --------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------- |
| model-value (v-model) | Controlled value | string \| number \| boolean \| null | undefined |
| default-value | Initial uncontrolled value | string \| number \| boolean \| null | null |
| variant | Radio-group variant | `'default'\|'capsule'\|'enclosed'\|'outline'` | `'default'` |
| size | Radio-group size | `'xs'\|'sm'\|'md'\|'lg'\|'xl'` | `-` |
| status | Semantic status color for checked items | `SemanticStatus` | undefined |
| options | Options; replaces default slot when supplied | Array<string \| number \| boolean \| RadioOption \| Record<string, unknown>> / `(query, { signal }) => Array / Promise` | `undefined` |
| orientation | Horizontal/vertical arrangement of radio-group options, default horizontal; not text reading direction | `'horizontal'\|'vertical'` | `'horizontal'` |
| block | Whether to stretch to the parent width; equal-width items in horizontal segmented variants | boolean | false |
| disabled | Disabled state; inherits from the form/group when omitted | boolean | undefined |
| readonly | Readonly state; inherits from the form/group when omitted | boolean | undefined |
| field-names | Option field mapping | ChoiceFieldNames | undefined |
| aria-label | Accessible group name | string | '' |
| edit-mode | Editing mode, inherited from FormItem and Form | `'direct' \| 'popup'` | `'direct'` |
| read-pretty | Independent read presentation; explicit false overrides the parent | `boolean` | `false` |
| clearable | Deferred editor clearing; does not change native deselection | `boolean` | `false` |
| empty-value | Explicit presentation clear output; does not control native unchecking | `string \| number \| boolean \| null \| (() => string \| number \| boolean \| null)` | `null` |
| empty-values | Empty-value recognition; field takes precedence over FormItem and Form | `readonly unknown[]` | `-` |
| empty-text | Read empty text; an explicit empty string is valid | `string` | `'-'` |
| before-commit | Guard before saving a deferred edit; return a boolean or Promise, or complete via done | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |
| open | Controlled editor visibility, separate from native input focus | `boolean` | `-` |
| default-open | Initial visibility of an uncontrolled editor | `boolean` | `false` |
| popup-container | Editor mount container | `string \| HTMLElement \| false` | `-` |
| name | Native input name within the group | string | undefined |

### Radio Methods

| Method | Description | Arguments | Returns |
| ------ | --------------------------- | ---------------------- | ------ |
| select | Request a selection; obeys disabled/readonly | - | void |
| focus | Focus the control | options?: FocusOptions | void |
| blur | Blur the control | - | void |

### Radio Events

| Event | Description | Arguments |
| ------------------ | -------- | --------------------------------- |
| update:modelValue | Proposes a new value | value: string \| number \| boolean \| null |
| change | Value change proposal | value: string \| number \| boolean \| null, event?: Event |
| focus | Focus | event: FocusEvent |
| blur | Blur | event: FocusEvent |
| update:open | Controlled editor visibility update | open: boolean |
| open-change | Actual editor visibility change | open: boolean |
| click | Click; not emitted while disabled | event: MouseEvent |

### RadioGroup Events

| Event | Description | Arguments |
| ------------------ | --------------------------- | ---------------------------------------------- |
| update:modelValue | Proposes a new value | value: string \| number \| boolean \| null |
| change | Value change proposal | value: string \| number \| boolean \| null, event?: Event |
| update:open | Controlled editor visibility update | open: boolean |
| open-change | Actual editor visibility change | open: boolean |
| load-error | Explicit option loading failed; does not change the model | error: unknown |

### Radio Slots

| Slot | Description | Prop |
| ------ | ------------ | ---------------------------------------- |
| radio | Custom radio control Replaces the circular indicator and retains the native input. Button-style radios use the default slot. | `checked:boolean`<br/>`disabled:boolean` |
| read | Custom read content, taking precedence over empty-text | value: string \| number \| boolean \| null, text: string |
| default | Button label or default circular label | checked: boolean, disabled: boolean |
| checked-icon | Default circular checked icon | - |
| unchecked-icon | Default circular unchecked icon | - |

### RadioGroup Slots

| Slot | Description | Prop |
| ------ | ------------- | ---------------------------------------- |
| radio | Custom radio control | `checked:boolean`<br/>`disabled:boolean` |
| label | Radio label content | `data: RadioOption, checked: boolean` |
| read | Custom read content, taking precedence over empty-text | value: string \| number \| boolean \| null, text: string |
| default | Native child options when options is omitted | - |

## Types

```ts
import {
  Radio,
  RadioGroup,
  type RadioProps,
  type RadioInstance,
  type RadioGroupProps,
  type RadioGroupInstance,
} from '@maple-design/ui-vue'
```

### RadioOption

| Field | Description | Type |
| -------- | -------------- | ----------------------------------------------------------------- |
| value | Option identity | string \| number \| boolean |
| label | Label or render function | VNodeChild \| (data: RadioOption, checked: boolean) => VNodeChild |
| disabled | Disable interaction | boolean |
| readonly | Read-only interaction | boolean |

### ChoiceFieldNames

`{ label?: string; value?: string; disabled?: string; readonly?: string; indeterminate?: string }`

Exported types：`RadioOption`、`ChoiceFieldNames`。

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-radio-action-padding` | `6px` | `padding` |
| `--mp-radio-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-radio-control-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-radio-control-border-width` | `2px` | `border` |
| `--mp-radio-control-color` | `var(--mp-sys-color-border-default)` | `border-color`, `color` |
| `--mp-radio-control-color-checked` | `var(--mp-sys-color-accent)` | `background`, `border-color`, `color` |
| `--mp-radio-control-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-radio-control-color-error` | `var(--mp-sys-color-content-danger)` | `border-color`, `box-shadow`, `color` |
| `--mp-radio-control-size` | `24px` | `font-size`, `height`, `width` |
| `--mp-radio-group-gap` | `0` | `gap` |
| `--mp-radio-label-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-radio-label-gap` | `0` | `margin-inline-start` |
| `--mp-radio-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-radio-label-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-radio-outline-border-radius` | `var(--mp-sys-control-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--mp-radio-segment-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-radio-status-danger-background-color` | `var(--mp-radio-status-danger-color)` | `background` |
| `--mp-radio-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-radio-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-radio-status-default-background-color` | `var(--mp-radio-status-default-color)` | `background` |
| `--mp-radio-status-default-color` | `var(--mp-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--mp-radio-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-radio-status-info-background-color` | `var(--mp-radio-status-info-color)` | `background` |
| `--mp-radio-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-radio-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-radio-status-primary-background-color` | `var(--mp-radio-status-primary-color)` | `background` |
| `--mp-radio-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-radio-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-radio-status-secondary-background-color` | `var(--mp-radio-status-secondary-color)` | `background` |
| `--mp-radio-status-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--mp-radio-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-radio-status-success-background-color` | `var(--mp-radio-status-success-color)` | `background` |
| `--mp-radio-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-radio-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-radio-status-tertiary-background-color` | `var(--mp-radio-status-tertiary-color)` | `background` |
| `--mp-radio-status-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--mp-radio-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-radio-status-warning-background-color` | `var(--mp-radio-status-warning-color)` | `background` |
| `--mp-radio-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-radio-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-radio-action-padding: 6px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
