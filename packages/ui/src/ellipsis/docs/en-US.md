# Ellipsis

Single-line or multi-line truncation with optional expansion and Tooltip.

## Basic examples

### Single line

```demo
../example/demos/en-US/line.vue
```

## Content and presentation

### Controlled expansion


```demo
../example/demos/en-US/two-way-binding.vue
```

### Custom tooltip

```demo
../example/demos/en-US/tooltip.vue
```

## Data and options

### Multiple lines

expand-trigger supports only click. Invalid values produce Vue prop validation warnings in development and do not enable button semantics, click or keyboard expansion. line-clamp accepts finite numbers or numeric strings of at least one row and floors decimals. Values below one, nonfinite values and invalid strings warn and fall back to ordinary single-line mode, clearing old multiline styles. Prefer plain text or inline content without independent interactions. The default Tooltip still does not detect actual overflow and remains focusable with Tab when enabled. Custom tooltip content and controlled expansion remain unchanged.

```demo
../example/demos/en-US/multiple-line.vue
```

## Interaction and control

### Interactive expansion


```demo
../example/demos/en-US/expand.vue
```

## API

### Ellipsis Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `expand` | Controlled expansion | `boolean` | `undefined` |
| `default-expand` | Initial uncontrolled expansion | `boolean` | `false` |
| `expand-trigger` | Enable click / Enter / Space toggling | `'click'` | `—` |
| `line-clamp` | Positive line count; omitted or invalid means single line | `number \| string` | `—` |
| `tooltip` | Tooltip configuration; false disables it | `boolean \| TooltipProps` | `true` |

Providing `expand` makes the component request updates from its parent rather than changing controlled state. When omitted, internal state is used, initialized once by `default-expand`. Tooltip follows its own width and trigger defaults; display does not depend on measured overflow. Touch callers can include `click` in `tooltip.trigger` explicitly. External class/style/width apply directly to the text node.

### Ellipsis Events

| Event | Description | Arguments |
| --- | --- | --- |
| `update:expand` | the new state requested by user interaction; external updates do not emit it. | `expand: boolean` |

### Ellipsis Slots

| Slot | Description | Arguments |
| --- | --- | --- |
| `default` | body text. | — |
| `tooltip-content` | tooltip content. Without it, tooltip.content takes precedence, then body text; content is not concatenated twice. | — |

expandable text supports Enter / Space; tooltip-enabled text is focusable with Tab. No public instance methods.

## Types

```ts
import { Ellipsis, type EllipsisProps, type EllipsisInstance } from '@maple-design/ui-vue'
```

### Imports and event types

The subentry default component and the named components from the subentry and root are the same component. Props includes actual listener parameters. Events remain notifications and do not await returned Promises. Use only the documented instance methods.

```ts
import Ellipsis, { Ellipsis as NamedEllipsis } from '@maple-design/ui-vue/ellipsis'
import { Ellipsis as RootEllipsis } from '@maple-design/ui-vue'
import type { EllipsisProps, EllipsisInstance } from '@maple-design/ui-vue'
import type { EllipsisProps as SubEllipsisProps } from '@maple-design/ui-vue/ellipsis'
const options: EllipsisProps = { 'onUpdate:expand': (expanded: boolean) => String(expanded) }
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-ellipsis-focus-color` | `var(--mp-sys-color-action-primary)` | Component styling |
| `--mp-ellipsis-focus-offset` | `2px` | Component styling |
| `--mp-ellipsis-focus-width` | `2px` | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-ellipsis-focus-color: var(--mp-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
