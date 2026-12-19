# NoticeBar

Display temporary system notices or campaign messages.

## Basic examples

### Basic Usage

```demo
../example/demos/basic.en-US.vue
```

### Pause scrolling

Use `paused` with an action button to let readers pause and resume. When the system requests reduced motion, content wraps without animation.

`speed` is measured in CSS pixels per second. The cycle is recalculated when the container, text, or slot content changes size; animation progress is retained, so the visible position may shift. Provide a pause button in `action` as shown below, or use `closable` to let readers dismiss continuous motion.

```demo
../example/demos/en-US/pausable.vue
```

## Reading direction

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Icons, text and close actions follow reading order. Scrolling text moves from inline end toward start, reversing motion in RTL without mirroring text or changing close/replay event meanings.

Icon and close spacing use `--mp-notice-bar-icon-margin` and `--mp-notice-bar-close-margin`; RTL uses `--mp-notice-bar-icon-margin-rtl` and `--mp-notice-bar-close-margin-rtl`. The close control uses the nearest LocaleProvider, falling back to the global language.

String `speed` and `delay` values are parsed by their numeric prefix. Nonfinite speeds and speeds below 1 use 1 px/s; invalid or nonfinite delays use 0 seconds, while negative delays retain CSS animation semantics. Closing hides the component without unmounting it; remount it from the parent to show it again. Internal instance state and handlers are not public reopen or pause methods; use `paused` to pause.

## API

### NoticeBar Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `text` | Notice text | `string` | `-` |
| `status` | Semantic status | `'info' \| 'success' \| 'warning' \| 'danger'` | `'warning'` |
| `variant` | Visual variant | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` |
| `closable` | Show close icon | `boolean` | `false` |
| `icon` | Left-icon name; empty string hides it | `string` | `info-circle` |
| `color` | Text color | `string` | `-` |
| `background` | Background color | `string` | `-` |
| `scrollable` | Enable marquee | `boolean` | `false` |
| `paused` | Pause the scrolling animation; resume from the current position when disabled | `boolean` | `false` |
| `speed` | Scroll speed (px/s) | `number \| string` | `50` |
| `delay` | Delay before scroll (s) | `number \| string` | `1` |

### NoticeBar Events

| Event | Description | Arguments |
| --- | --- | --- |
| `close` | Emitted on close | `event` |
| `replay` | Emitted after one scroll loop | `-` |

### NoticeBar Slots

| Name | Description |
| --- | --- |
| `default` | Content |
| `icon` | Left icon |
| `action` | Right action |

## Types

```ts
import { NoticeBar, type NoticeBarProps, type NoticeBarInstance } from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-notice-bar-accent-danger-color` | `var(--mp-sys-color-content-danger)` | `border-color`, `color` |
| `--mp-notice-bar-accent-info-color` | `var(--mp-sys-color-content-info)` | `border-color`, `color` |
| `--mp-notice-bar-accent-success-color` | `var(--mp-sys-color-content-success)` | `border-color`, `color` |
| `--mp-notice-bar-accent-warning-color` | `var(--mp-sys-color-content-warning)` | `border-color`, `color` |
| `--mp-notice-bar-border-width` | `1px` | `border` |
| `--mp-notice-bar-close-margin` | `0 0 0 8px` | `margin` |
| `--mp-notice-bar-close-margin-rtl` | `0 8px 0 0` | `margin` |
| `--mp-notice-bar-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background` |
| `--mp-notice-bar-danger-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-notice-bar-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-notice-bar-height` | `40px` | `min-height` |
| `--mp-notice-bar-icon-margin` | `0 8px 0 0` | `margin` |
| `--mp-notice-bar-icon-margin-rtl` | `0 0 0 8px` | `margin` |
| `--mp-notice-bar-icon-size` | `18px` | `font-size` |
| `--mp-notice-bar-info-background-color` | `var(--mp-sys-color-status-info)` | `background` |
| `--mp-notice-bar-info-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-notice-bar-padding` | `0 12px` | `padding` |
| `--mp-notice-bar-success-background-color` | `var(--mp-sys-color-status-success)` | `background` |
| `--mp-notice-bar-success-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-notice-bar-tonal-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-danger) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-tonal-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-info) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-tonal-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-success) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-tonal-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-warning) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background` |
| `--mp-notice-bar-warning-color` | `var(--mp-sys-color-content-on-dark)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-notice-bar-accent-danger-color: var(--mp-sys-color-content-danger);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
