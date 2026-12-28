# Rate

Used to rate things.

## Basic examples

### Basic Usage

```demo
../example/demos/basic-usage.vue
```

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

```demo
../example/demos/appearance-lab.en-US.vue
```

### Disabled And Readonly


The `disabled` property sets the score to the no-click state, and `disabled-color` sets the icon color when disabled.
The score is set to read-only via the `readonly` property.

```demo
../example/demos/disabled-and-readonly.vue
```

## Content and presentation

### Customize Rating Icon Size And Gap

Use the `size` property to set the size of the score icon.
Set the interval between scores via the `gap` property.

```demo
../example/demos/custom-rating-icon-size-and-gap.vue
```

### Allow Half Rating

The `allow-half` attribute is used to set the rating to semi selective, and the `half-icon` attribute is used to set the style of semi selective.

```demo
../example/demos/half-star.vue
```

### Rating count and clearing

Compare rating totals and clearing the current selection, separately from half steps, keyboards and controlled values.

<details>
<summary>Configuration details and limits</summary>

#### Can Be Cleared

The `clearable` property allows users to clear score.

#### Customize Total Rating

Set the total rating through the `count` attribute.

</details>

```demo
../example/demos/value-rules-comparison.en-US.vue
```

### Sizes and symbols


```demo
../example/demos/sizes-and-symbols.en-US.vue
```

## Customization and slots

### Customize Rating Icon Style


Set the selected and unselected icons through the `icon` and `empty-icon` properties.
Set the selected and unselected colors through the `color` and `empty-color` properties.

```demo
../example/demos/custom-rating-icon-style.vue
```

## Interaction and control

### Interaction states


Use this example for rating feedback. Adjust disabled, read-only and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

```demo
../example/demos/state-lab.vue
```

### Listen Event

Other interaction logic is completed by calling the `change` event.

> For form validation of the rate, please use the [FormItem component](/en-US/form-item/).

```demo
../example/demos/listen-event.vue
```

### Keyboard and state

```demo
../example/demos/keyboard.en-US.vue
```

## Editing and confirmation

Clearing in the popup updates the bound value when you confirm. Cancel keeps the original value.

Set `edit-mode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

Use `before-commit` to validate a save. A failed check keeps the editor open.

`read-pretty` is an independent boolean alongside `readonly` and `disabled`. It inherits from field to FormItem to Form; explicit `false` overrides the parent. The default is `false`. Reading mode renders no editor.

Inside FormItem, when `for` matches Rate's `id`, the rating control uses the form label as its accessible name; explicit `aria-label` or `aria-labelledby` takes precedence. Clicking the default native label focuses an enabled rating control; preventing the label click default cancels that focus.

## API

### Rate Props

| Prop | Description | Type | Default |
| -------------- | ------------------------------------------------- | -------------------------------- | ---------- |
| model-value | Controlled value, including zero; external updates emit no events | number | undefined |
| default-value | Initial uncontrolled value; subsequent changes do not reset it | number | 0 |
| count | 0 < count <= 1000; floors to at least one; invalid or oversized counts fall back to five | number \| string | 5 |
| allow-half | Enable half-point steps | boolean | false |
| clearable | Click the current score again to clear; keyboard boundaries do not clear | boolean | false |
| empty-value | Value emitted on clear. Defaults to 0 when omitted. | `number \| null \| (() => number \| null)` | `undefined` |
| grading | Fixed five-face rating; overrides slots and icon props | boolean | false |
| disabled | Disable interaction; inherits Form when omitted | boolean | undefined |
| status | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus` | undefined |
| readonly | Focusable but not editable; inherits Form when omitted | boolean | undefined |
| aria-label | Accessible business label | string | undefined |
| size | Icon dimension: number/numeric string in px, otherwise CSS length | number \| string | Style default |
| gap | Icon spacing: number/numeric string in px, otherwise CSS length | number \| string | Style default |
| color | Active color or increasing per-icon threshold color map | string \| Record<string, string> | undefined |
| empty-color | Inactive color | string | undefined |
| disabled-color | Disabled color, overriding active/inactive colors | string | undefined |
| icon | Checked icon | string \| Component | Filled star |
| half-icon | Half icon | string \| Component | Half star |
| empty-icon | Unchecked icon | string \| Component | Empty star |
| ripple | Click ripple | boolean | true |
| `empty-values` | Values treated as empty. The field overrides FormItem and Form with the entire list. Built-in required validation uses this list. [Empty-value rules](/en-US/guide/empty-values/) | `readonly unknown[]` | Inherited |
| `empty-text` | Placeholder for empty values in read-pretty mode. Field settings override FormItem and Form. The read slot takes precedence. An empty string is valid. | `string` | `'-'` |

size/gap do not accept xs/sm/md/lg/xl presets. Omitted or invalid values retain style defaults. Size must be positive; gap accepts zero and negative gaps fall back to the style default. CSS var/calc/min/max/clamp lengths are supported. Scores normalize to 0–count in steps of 1 or 0.5. Non-finite scores display zero without changing the external value.

before-commit uses ({ value, previousValue }, done, { signal }). Return a boolean or Promise, or call done. A synchronous undefined return waits for done; aborted signals prevent stale results from committing. Ordinary change only notifies and does not await return values.

### Rate Events

| Event | Arguments | Description |
| ------------------ | ------------- | ----------------------------------------- |
| update:model-value | value: number \| null | User produces a new value |
| change | value: number \| null | Confirmed new value; no duplicate for equal values |
| hover-change | value: number \| null | Hover preview; resets to zero on leave/blur/disabled/readonly |

Handled scoring keys clear pointer preview and emit hover-change(0) once if a preview was active. If a controlled parent refuses an update, the display follows the external value. Later pointer motion can preview again; unhandled keys preserve the preview.

### Rate Slots

| Slot | Arguments | Description |
| --------- | ------------------------ | ---------------------------------------------- |
| character | { index, value, active } | index starts at zero, value at one; active means fully selected; replaces the rating symbol |
| read | { value, text } | Custom reading content retaining nullable models |

Precedence: grading > character > icon/half-icon/empty-icon > default icon. String icons require global registration; component values do not.

character.active means fully selected: at 1.5, the second symbol has active=false and its wrapper carries the half-selection class. read receives { value, text }, retaining null/undefined with shared formatted text. Custom read takes precedence over empty-text without changing an empty model to zero. Neither slot executes business tasks.

### Rate Methods

focus() focuses the rating; blur() removes focus. Readonly remains focusable, while disabled leaves the Tab sequence. Arrow keys adjust, Home clears and End selects the maximum. Keyboard events from interactive children and Alt/Ctrl/Meta combinations are not intercepted. Touch and mouse share half-selection/clearing rules.

Public focus/blur methods are callable from initial mount. Focus opens an editable deferred editor and targets it after readiness; disabled, readonly, or reading fields do not open. Blur only blurs the current target without reopening. Stored methods never bind an old editor; closure, mode changes, deactivation, or unmount cancel queued calls.

## Types

```ts
import { Rate, type RateProps, type RateInstance } from '@maple-design/ui-vue'
```

## CSS Variables

Cedar defaults to gold stars and compact spacing. Maple defaults to the theme primary color and larger touch spacing. CSS variables with the same suffix serve the same purpose on both platforms, while defaults may differ.

`transition-duration` controls hover/color transitions, `scale-duration` controls selection animation, and `transition-timing-function` controls easing. Reduced motion disables these animations. `size` and `gap` props override the corresponding tokens for a single instance.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-rate-action-padding` | `4px` | `padding` |
| `--mp-rate-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-rate-active-scale` | `1.2` | `transform` |
| `--mp-rate-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-rate-empty-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-rate-error-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-rate-color-focus` | `var(--mp-sys-color-action-primary)` | Component styling |
| `--mp-rate-focus-offset` | `2px` | Component styling |
| `--mp-rate-focus-width` | `2px` | Component styling |
| `--mp-rate-gap` | `0px` | `margin-inline-end` |
| `--mp-rate-min-height` | `0px` | `min-height` |
| `--mp-rate-scale-duration` | `250ms` | `animation` |
| `--mp-rate-size` | `24px` | `font-size` |
| `--mp-rate-status-danger-color` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-rate-status-default-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-rate-status-info-color` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-rate-status-primary-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-rate-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-rate-status-success-color` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-rate-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-rate-status-warning-color` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-rate-transition-duration` | `250ms` | `transition` |
| `--mp-rate-transition-timing-function` | `ease` | `animation`, `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-rate-action-padding: 4px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
