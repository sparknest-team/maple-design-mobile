# BackTop

Visibility RAF and JS duration/easing interpolation have separate ownership. Old listeners/canceled or consumed frames cannot replay after target replacement/deactivation/disposal. Recheck after custom easing before writing; RAF/cancel/time origin use the target owner window. Retained inactive/disposed commands are inert, activation does not resume old animation. Scoped14/full30 per copy pass using controlled queues/iframe, not native browser/OS proof. Default200ms/API remain; no CSS token added.

A native button that scrolls the page or an explicit container to the top.

## Basic examples

### Basic usage

```demo
../example/demos/en-US/basic-usage.vue
```

## Customization and slots

### Custom position


```demo
../example/demos/en-US/custom-position.vue
```

## Interaction and control

### Switch scroll container


```demo
../example/demos/en-US/target-container.vue
```

### Content and events

```demo
../example/demos/en-US/custom-content.vue
```

The examples use isolated local containers. Omit `target-container` to listen to the page, not the nearest scrollable ancestor. A selector that is invalid or missing hides the button; use a reactive getter for a container mounted asynchronously. `popup-container` controls where the button renders, not what scrolls.

## Lifecycle and edge cases

### Scheduling Lifecycle

duration must be finite, nonnegative milliseconds; zero scrolls immediately. Invalid durations produce Vue prop validation warnings in development and retain the immediate-completion runtime fallback. The easing presets are linear, quartOut and easeInOutCubic; invalid names warn and fall back to quartOut. A custom function receives progress from 0 to 1: finite results are clamped to 0–1, while nonfinite or nonnumeric results use the current linear progress. Promises are not awaited. Thrown errors propagate unchanged to the calling environment; that frame schedules no further animation, and scrollToTop can retry. No click success or extra error event is fabricated.

```demo
../example/demos/en-US/scheduler-lifecycle.vue
```

## API

### BackTop Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `target-container` | Scroll target; omitted means page | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined)` | `—` |
| `popup-container` | Render target; false renders locally | `string \| HTMLElement \| false` | `body` |
| `visible-height` | Inclusive scroll threshold in px, numeric strings accepted | `number \| string` | `200` |
| `duration` | Animation duration in ms; 0 is immediate | `number` | `200` |
| `easing` | Built-in curve or normalized progress function | `'linear' \| 'quartOut' \| 'easeInOutCubic' \| ((progress: number) => number)` | `'quartOut'` |
| `right` | Right offset; number in px, string accepts CSS units | `number \| string` | `—` |
| `bottom` | Bottom offset; number in px, string accepts CSS units | `number \| string` | `—` |
| `elevation` | Shadow level; true uses level 2 | `boolean \| number` | `true` |
| `aria-label` | Accessible name | `string` | `'Back to top'` |

When `popup-container=false`, the button is positioned absolutely; give its containing block `position: relative`. Repeated clicks replace the previous animation; changing target, deactivation and unmount cancel queued work. Reduced-motion preference skips animation. Horizontal scroll position is preserved.

### BackTop Events

| Event | Description | Arguments |
| --- | --- | --- |
| `click` | emitted once per activation. | `event: MouseEvent` |

### BackTop Slots

| Slot | Description | Arguments |
| --- | --- | --- |
| `default` | noninteractive text or icons. The root is already a native button; do not nest another Button or link. | — |

### BackTop Methods

| Method | Description | Arguments |
| --- | --- | --- |
| `scrollToTop` | scrolls the current target without emitting an additional click. | — |

Tab focuses the visible button; Enter / Space activates it. Hidden buttons are not focusable.

## Types

```ts
import { BackTop, type BackTopProps, type BackTopInstance } from '@maple-design/ui-vue'
```

### Imports and event types

The subentry default component and the named components from the subentry and root are the same component. Props includes actual listener parameters. Events remain notifications and do not await returned Promises. Use only the documented instance methods.

```ts
import BackTop, { BackTop as NamedBackTop } from '@maple-design/ui-vue/back-top'
import { BackTop as RootBackTop } from '@maple-design/ui-vue'
import type { BackTopProps, BackTopInstance } from '@maple-design/ui-vue'
import type { BackTopProps as SubBackTopProps } from '@maple-design/ui-vue/back-top'
const options: BackTopProps = { onClick: (event: MouseEvent) => event.preventDefault() }
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-back-top-background-color` | `var(--mp-sys-color-surface-raised)` | `background` |
| `--mp-back-top-bottom` | `40px` | `bottom` |
| `--mp-back-top-button-border-radius` | `50%` | `border-radius` |
| `--mp-back-top-button-size` | `var(--mp-sys-control-touch-target)` | `height`, `width` |
| `--mp-back-top-focus-color` | `var(--mp-sys-color-action-primary)` | Component styling |
| `--mp-back-top-focus-offset` | `2px` | Component styling |
| `--mp-back-top-focus-width` | `2px` | Component styling |
| `--mp-back-top-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-back-top-hover-background-color` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-back-top-icon-size` | `20px` | `height`, `width` |
| `--mp-back-top-right` | `40px` | `right` |
| `--mp-back-top-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-back-top-z-index` | `var(--mp-z-index-local-sticky)` | `z-index` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-back-top-background-color: var(--mp-sys-color-surface-raised);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
