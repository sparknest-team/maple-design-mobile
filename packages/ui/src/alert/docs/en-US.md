# Alert

The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border).

### Intro

Alerts display brief messages for the user without interrupting their use.

## Basic examples

### Basic usage

```demo
../example/demos/basic.en-US.vue
```

## Appearance and states

### Appearance configuration comparison

Standard, tonal and outline alerts use primary text for the title and secondary text for the body. Filled alerts use light text, and text alerts use the status color. Status icons and outline borders use accent colors. Standard and tonal alerts use the same tinted backgrounds as Section. The content variable also sets the root inherited color, used by close icons and actions without an explicit color. Maple dark mode inherits these colors while retaining its geometry overrides: 16px padding, 22px icons, 12px icon/close gaps and 1.5 body line height. color changes only the background; callers must also verify foreground contrast. The CSS variables table lists the :root defaults before theme overrides.

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

The status options start with `default`.

Use this example for the emphasis of informational messages. Adjust variant, status and compare the component with the same data. Keep the content unchanged while comparing the available settings.

#### Type

`status`: `info` / `success` / `warning` / `danger` / `default`. Every status shows an icon by default. Use `:show-icon="false"` to hide it or `#icon` to customize it.

</details>

```demo
../example/demos/appearance-lab.en-US.vue
```

## Content and presentation

### Title, alignment and banners


Compare title hierarchy, centered content and page-wide banners. Actions and dismiss behavior have separate examples.

```demo
../example/demos/content-comparison.en-US.vue
```

### Hide Icon

```demo
../example/demos/show-icon.en-US.vue
```

### Action

```demo
../example/demos/action.en-US.vue
```

### Message

```demo
../example/demos/message.en-US.vue
```

## Customization and slots

### Custom Icon


```demo
../example/demos/custom-icon.en-US.vue
```

## Interaction and control

### Dismiss controls and custom icons


Operate the default and custom dismiss controls to compare the same dismissal behavior.

<details>
<summary>Configuration details and limits</summary>

#### Allow To Close

The close button supports keyboard activation. close fires once; closed fires after the leave transition finishes.

Activate Close with a click, Space or Enter. The close event starts closing; closed follows the leave transition. Unmounting the component in close prevents observing its completed transition. This Demo retains the instance, counts both events, and reopens with a fresh key without changing other Alert instances.

</details>

The close control uses the shared `common.close` locale key and updates reactively with its language scope. The `close-icon` slot replaces only the graphic. Customize `locale.common.close` through Cedar ConfigProvider, or the `'common.close'` message through Maple LocaleProvider.

`elevation` accepts only booleans or numbers. Use `:elevation="4"` for a numeric level; the string `elevation="4"` is outside the public type. Keyboard activation and clicks emit a MouseEvent; `closed` still fires after the leave transition.

```demo
../example/demos/dismiss-comparison.en-US.vue
```

## API

### Alert Props

| Prop | Description | Type | Default |
| ----------- | -------------------------------------------------------------------- | ------------------- | ---------- |
| status | Type, optional values are `info`, `success`, `warning`, `danger`, `default` | _AlertStatus_<br>`'default' \| 'success' \| 'info' \| 'warning' \| 'danger'` | `info` |
| `variant` | Variant, optional values are `default` / `standard` / `text` / `outline` / `tonal` | _AlertVariant_<br>`'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `standard` |
| `color` | Background color | _string_ | `-` |
| `title` | Title | _string_ | `-` |
| `message` | Content | _string_ | `-` |
| `show-icon` | Whether to show the left icon | _boolean_ | `true` |
| `closable` | Whether the alert is `closeable` | _boolean_ | `false` |
| `banner` | Full-width mode without rounded corners | _boolean_ | `false` |
| `center` | Whether to center content | _boolean_ | `false` |
| `elevation` | Elevation, optional values are `true`, `false`, and levels from `0-24` | _number \| boolean_ | `false` |

### Alert Slots

| Name | Description |
| ------------ | ---------- |
| `default` | Content |
| `title` | Title |
| `icon` | The prepend icon of alert |
| `action` | Right action |
| `close-icon` | The close icon of alert |

### Alert Events

| Event | Description | Callback arguments |
| -------- | ------------------ | -------------- |
| `close` | Triggered when the Close button is clicked and can only be used when the Close button is displayed | `event: MouseEvent` |
| `closed` | Triggered after the leave transition completes | `-` |

## Types

```ts
import { Alert, type AlertProps, type AlertInstance } from '@maple-design/ui-vue'
```

```ts
import type { AlertInstance, AlertProps, AlertStatus, AlertVariant } from 'ui'
```

## CSS Variables

See `--mp-alert-*` variables under `:root` in `style/token.less`. All use the `--mp-alert-` prefix and support customization through [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-alert-action-margin-left` | `var(--mp-sys-space-5)` | `margin-inline-start` |
| `--mp-alert-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-alert-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-alert-box-shadow` | `none` | `box-shadow` |
| `--mp-alert-close-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |
| `--mp-alert-close-margin-left` | `var(--mp-sys-space-4)` | `margin-inline-start` |
| `--mp-alert-default-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-alert-default-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-alert-default-default-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-alert-default-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-alert-default-solid-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-alert-default-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-alert-default-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-alert-font-size-content` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-alert-font-size-title` | `var(--mp-sys-font-size-lg)` | `font-size`, `min-height` |
| `--mp-alert-font-weight-title` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-alert-icon-margin-right` | `var(--mp-sys-space-4)` | `margin-inline-end` |
| `--mp-alert-icon-size` | `16px` | `font-size` |
| `--mp-alert-line-height` | `1.5715` | `line-height` |
| `--mp-alert-line-height-title` | `1.5` | `line-height`, `min-height` |
| `--mp-alert-outline-danger-border` | `var(--mp-sys-color-status-danger)` | `border-color` |
| `--mp-alert-outline-danger-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-danger-icon` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-alert-outline-danger-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-default-border` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-alert-outline-default-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-default-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-default-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-info-border` | `var(--mp-sys-color-status-info)` | `border-color` |
| `--mp-alert-outline-info-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-info-icon` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-alert-outline-info-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-success-border` | `var(--mp-sys-color-status-success)` | `border-color` |
| `--mp-alert-outline-success-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-success-icon` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-alert-outline-success-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-warning-border` | `var(--mp-sys-color-status-warning)` | `border-color` |
| `--mp-alert-outline-warning-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-warning-icon` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-alert-outline-warning-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-padding-horizontal` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-alert-padding-horizontal-with-title` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-alert-padding-vertical` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-alert-padding-vertical-with-title` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-alert-standard-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-danger-border` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-danger-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-danger-icon` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-alert-standard-danger-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) 5%, var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-default-border` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-alert-standard-default-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-default-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-default-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-info-border` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-info-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-info-icon` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-alert-standard-info-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-success-border` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-success-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-success-icon` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-alert-standard-success-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-warning-border` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-warning-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-warning-icon` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-alert-standard-warning-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-title-margin-bottom` | `var(--mp-sys-space-2)` | `margin-top` |
| `--mp-alert-tonal-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-danger-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-danger-icon` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-alert-tonal-danger-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-alert-tonal-default-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-default-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-default-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-info-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-info-icon` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-alert-tonal-info-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-success-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-success-icon` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-alert-tonal-success-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-warning-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-warning-icon` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-alert-tonal-warning-title` | `var(--mp-sys-color-content-primary)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-alert-border-radius: var(--mp-sys-radius-md);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.
