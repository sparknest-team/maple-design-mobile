# Switch

The same scenarios, parameters and interactions as Cedar. Only component prefixes differ; themes and site shells remain independent.

## Basic examples

### Controlled and default value

```demo
../example/demos/basic.vue
```

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

Use this example for settings that take effect immediately. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

```demo
../example/demos/appearance-lab.en-US.vue
```

## Customization and slots

### Custom colors


```demo
../example/demos/custom-color.vue
```

### Custom text

Switch inherits source dir: its unchecked handle starts at inline start and moves toward inline end when checked. Space/Enter still toggle. Direction changes do not modify values; disabled, readonly and loading states block commits.

```demo
../example/demos/custom-text.vue
```

### Custom icons

```demo
../example/demos/custom-icon.vue
```

### Ripple and handle elevation

```demo
../example/demos/custom.vue
```

## Interaction and control

### Interaction state comparison

A switch inherits disabled from its FormItem or Form. Set `:disabled="false"` on an individual switch to keep it available.


Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for settings that take effect immediately. Adjust disabled, read-only and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

```demo
../example/demos/state-lab.vue
```

### Loading

```demo
../example/demos/loading.vue
```

### Focus and event order

```demo
../example/demos/events.vue
```

### Custom values and events

```demo
../example/demos/custom-value.vue
```

## Async and dynamic data

### Async allow, deny and rejection

Return a boolean or promise from `before-change` to accept or reject the toggle. While waiting, the switch shows loading, sets `aria-busy` and ignores repeated clicks.

```demo
../example/demos/switch-interception.vue
```

## API

<!-- same-source-api:start -->

### Switch Props

Use ordinary `v-model`. `modelValue` is the actual switch value and matches checkedValue/uncheckedValue types. `defaultValue` initializes uncontrolled state once; later changes do not reset it. Explicit binding takes precedence, with no initialization `update:modelValue`.

| Prop | Meaning | Type | Default |
| ---------------- | ------------------------------------------------------------ | -------------------------------------------------------------------- | --------- |
| model-value | Controlled value; managed internally when omitted | string / number / boolean | undefined |
| default-value | Initial uncontrolled value; falls back to uncheckedValue | string / number / boolean | undefined |
| clearable | Show clearing in popup editing | boolean | false |
| empty-value | Value committed after clearing; accepts a value or factory | SwitchValue \| null \| (() => SwitchValue \| null) | undefined |
| empty-values | Empty-value recognition list; fully replaces inherited configuration. [Empty value rules](/en-US/guide/empty-values/) | readonly unknown[] | Inherits the field empty-value policy |
| empty-text | Reading placeholder; field > FormItem > Form | string | - |
| edit-mode | Editing mode; inherits FormItem/Form when unset. See editing-mode guidance for platform-specific values | FieldEditMode<br>`'direct' \| 'popup'` | undefined |
| read-pretty | Plain reading display, independent of readonly | boolean | undefined |
| before-commit | Cancelable interceptor before saving the editor | BeforeFieldCommit | undefined |
| open | Controlled editor open state | boolean | undefined |
| default-open | Initial uncontrolled editor state | boolean | false |
| popup-container | Editor mount container | PopupContainer | undefined |
| checked-value | Checked value | string / number / boolean | true |
| unchecked-value | Unchecked value | string / number / boolean | false |
| variant | Visual variant | `'default' \| 'outline' \| 'tonal' \| 'line'` | `'default'` |
| shape | Geometric shape; follows theme `--mp-switch-border-radius` by default | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| size | Switch size. Cedar inherits the form or global size, mapping xs/sm to sm and lg/xl to lg. Maple defaults to md. | sm / md / lg | undefined |
| status | Semantic status color when checked; preserves default look when omitted | SemanticStatus | undefined |
| disabled | Disable interaction, including inherited form disabled state The local field overrides FormItem and Form, including explicit false. | boolean | undefined |
| readonly | Read only; focus and click remain available without toggling The local field overrides FormItem and Form, including explicit false. | boolean | undefined |
| loading | Loading; blocks clicks and changes | boolean | false |
| before-change | Switch interceptor, not an event | (payload, done, context) => boolean / void / Promise<boolean / void> | — |
| checked-text | Checked label | string | — |
| unchecked-text | Unchecked label | string | — |
| checked-color | Checked track color | string | — |
| unchecked-color | Unchecked track color | string | — |
| loading-color | Loading-icon color | string | — |
| ripple | Click ripple | boolean | true |
| handle-elevation | Thumb elevation: true means level 2; numbers are integer-clamped to 0–24 | boolean / number | true |

before-change uses (payload, done, context). Return true, call done(), or fulfill a Promise with a non-false result to allow switching. Return false, call done(false), throw, fulfill with false or reject to cancel. Synchronous void waits for done; fulfilled `Promise<void>` allows. Waiting automatically shows loading and blocks duplicate input. In deferred editing, confirmation is disabled while waiting; closing the editor still cancels the operation. Exceptions cancel permission without adding an error event.
Pending results become stale after unmount, KeepAlive deactivation, external value updates or changes to disabled/readonly/loading.
Controlled mode only requests updates. Selection changes after the parent updates model-value. Without model-value, internal state is used.

### Switch Events

| Event | Arguments and timing |
| ------------------ | ---------------------------------------------------- |
| click | (event: Event), before interception when clicking is allowed |
| update:model-value | (nextValue: SwitchValue), after switching is allowed and before change |
| change | (nextValue: SwitchValue, event?: Event), once per commit |
| focus | (event: FocusEvent), on focus |
| blur | (event: FocusEvent), on blur |

Supports Enter/Space without repeated toggles on key repeat. disabled/loading emit neither click nor value changes; readonly may emit click without running the interceptor.
External model-value updates do not emit an extra change.

### Switch Slots

| Slot | Description | Arguments |
| -------------- | ---------------------------------------------------- | ---- |
| checked | Checked label; overrides checked-text; hidden for line/sm | — |
| unchecked | Unchecked label; overrides unchecked-text; hidden for line/sm | — |
| checked-icon | Checked thumb icon; replaced while loading | — |
| unchecked-icon | Unchecked thumb icon; replaced while loading | — |

### Switch Methods

No public methods.

<!-- same-source-api:end -->

## Types

```ts
import { Switch, type SwitchProps, type SwitchInstance } from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-switch-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-switch-checked-text-color` | `var(--mp-switch-text-color)` | `color` |
| `--mp-switch-disabled-opacity` | `0.5` | `opacity` |
| `--mp-switch-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-switch-focus-width` | `2px` | `box-shadow` |
| `--mp-switch-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-switch-gap` | `var(--mp-sys-space-2)` | `inset-inline-start`, `padding-inline` |
| `--mp-switch-handle-background` | `var(--mp-sys-color-surface-default)` | `background`, `color` |
| `--mp-switch-handle-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-switch-handle-size` | `16px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--mp-switch-height` | `24px` | `height` |
| `--mp-switch-hit-area` | `0px` | `inset` |
| `--mp-switch-line-handle-size` | `20px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--mp-switch-line-height` | `12px` | `height` |
| `--mp-switch-loading-duration` | `1s` | `animation` |
| `--mp-switch-outline-border-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border` |
| `--mp-switch-outline-border-width` | `2px` | `border` |
| `--mp-switch-ripple-duration` | `400ms` | `animation` |
| `--mp-switch-ripple-scale` | `2.4` | `transform` |
| `--mp-switch-shadow-color` | `#0003` | Component styling |
| `--mp-switch-size-lg-scale` | `1.2` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--mp-switch-size-sm-scale` | `0.8` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--mp-switch-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-switch-status-danger-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-danger-handle-color` | `var(--mp-switch-status-danger-color)` | `color` |
| `--mp-switch-status-danger-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-default-color` | `var(--mp-color-black)`<br>`rgb(var(--mp-gray-9))` (`:root[maple-theme='dark']`) | `background`, `border-color`, `color` |
| `--mp-switch-status-default-handle-background` | `var(--mp-switch-handle-background)`<br>`var(--mp-sys-color-surface-default)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-switch-status-default-handle-color` | `var(--mp-switch-status-default-color)`<br>`var(--mp-sys-color-content-primary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-default-text-color` | `var(--mp-sys-color-content-on-dark)`<br>`var(--mp-sys-color-content-on-bright)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-switch-status-info-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-info-handle-color` | `var(--mp-switch-status-info-color)` | `color` |
| `--mp-switch-status-info-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-switch-status-primary-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-primary-handle-color` | `var(--mp-switch-status-primary-color)` | `color` |
| `--mp-switch-status-primary-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-secondary-color` | `rgb(var(--mp-gray-7))`<br>`rgb(var(--mp-gray-4))` (`:root[maple-theme='dark']`) | `background`, `border-color`, `color` |
| `--mp-switch-status-secondary-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-secondary-handle-color` | `var(--mp-switch-status-secondary-color)` | `color` |
| `--mp-switch-status-secondary-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-switch-status-success-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-success-handle-color` | `var(--mp-switch-status-success-color)` | `color` |
| `--mp-switch-status-success-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-tertiary-color` | `rgb(var(--mp-gray-6))`<br>`rgb(var(--mp-gray-2))` (`:root[maple-theme='dark']`) | `background`, `border-color`, `color` |
| `--mp-switch-status-tertiary-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-tertiary-handle-color` | `var(--mp-switch-status-tertiary-color)`<br>`var(--mp-sys-color-content-secondary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-tertiary-text-color` | `var(--mp-sys-color-content-on-dark)`<br>`var(--mp-sys-color-content-primary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-switch-status-warning-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-warning-handle-color` | `var(--mp-switch-status-warning-color)` | `color` |
| `--mp-switch-status-warning-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-text-color` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-switch-tonal-handle-color` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-switch-tonal-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-switch-tonal-track-background` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-switch-tonal-unchecked-handle-background` | `var(--mp-sys-color-content-secondary)` | `background` |
| `--mp-switch-track-active-background` | `var(--mp-sys-color-action-primary)` | `background`, `border-color` |
| `--mp-switch-track-background` | `var(--mp-sys-color-content-secondary)` | `background` |
| `--mp-switch-track-error-background` | `var(--mp-sys-color-content-danger)` | `background`, `border-color` |
| `--mp-switch-width` | `40px` | `min-width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-switch-border-radius: var(--mp-sys-radius-pill);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.

### Track and handle colors

| Variable suffix: --mp-switch- | Default system role | Responsibility |
| ------------------------ | ----------------- | ---------------------------------------- |
| track-background | content-secondary | Ordinary unchecked solid track |
| track-active-background | content-brand | Checked track and keyboard-focus ring |
| track-error-background | content-danger | Interactive error track and tonal error border |
| handle-background | surface-default | Ordinary/checked/error thumb fill |
| handle-color | content-brand | Ordinary/checked/error thumb icon color |
| text-color | surface-default | Text on a solid track |
| checked-text-color | switch-text-color | Checked-track text; error retains existing foreground precedence |
| tonal-track-background | surface-muted | Tonal unchecked-track background |
| tonal-border-color | content-secondary | Tonal unchecked border and thumb fill |
| tonal-text-color | content-secondary | Tonal unchecked-track text |
| tonal-handle-color | surface-default | Tonal unchecked-thumb icon |

Defaults use the corresponding system roles, such as var(--mp-sys-color-content-secondary). Unchecked tonal uses tonal-text-color / tonal-handle-color; override both ordinary and tonal foregrounds when customizing every variant. Interactive error state uses paired text/handle colors, while disabled / loading suppresses error colors. Keep foregrounds readable on custom track colors.
