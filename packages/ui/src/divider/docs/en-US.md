# Divider

Separate content sections in lists and layouts.


## Basic examples

### Basic Usage

Separate adjacent content sections.

```demo
../example/demos/basic-usage.en-US.vue
```

## Layout and arrangement

### Vertical Divider

Vertical text aligns from top to bottom. The separator exposes its orientation through `aria-orientation`.


Set `orientation="vertical"` in a flex container with available height. Text follows the vertical direction.

```demo
../example/demos/vertical.en-US.vue
```

## Content and presentation

### With Text


Use `description` and `text-align` to position text at the start, center or end. Toggle RTL to inspect logical start/end alignment.

```demo
../example/demos/with-desc.en-US.vue
```

### Line size, style and color

Give a horizontal line 12px above and 24px below with `:spacing="[12, 24]"`. Use `:inset="[8, 32]"` to shorten the start and end by different amounts. On a vertical line, the inset runs from top to bottom.

```demo
../example/demos/line-appearance-comparison.en-US.vue
```

## Customization and slots

### Custom Content


The default slot takes priority over `description`. Provide padding for custom content in the caller.

```demo
../example/demos/custom.en-US.vue
```

## Interaction and control

### Live Properties


Toggle orientation, default slot text, opacity and hairline to inspect updates and restoration.

```demo
../example/demos/live-properties.en-US.vue
```

## Content and layout

### Content height and minimum thickness

Multiline descriptions and custom content occupy their full height, including spacing=0. Subsequent content stays below the divider.

```demo
../example/demos/content-flow.en-US.vue
```

## API

### Divider Props

Both `inset` and `spacing` accept a theme preset (`xs` through `xl`), pixels or a CSS length. A single value or one-item array applies to both sides. Use a pair of lengths such as `[8, "2rem"]` for different sides.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `orientation` | Horizontal/vertical orientation of the divider itself, default horizontal; does not control text alignment | `horizontal` \| `vertical` | `horizontal` |
| `type` | Line style. Use at least 3px for a visible double line. | `solid` \| `dashed` \| `dotted` \| `double` | `solid` |
| `text-align` | Text position along the line; start/end follow logical direction | `start` \| `center` \| `end` | `center` |
| `description` | Description text; the default slot takes priority | `string` | — |
| `inset` | Inset along the line. Pairs follow reading order horizontally and top to bottom vertically. | `DividerSize` | — |
| `spacing` | Gap to adjacent content. Pairs run top to bottom for horizontal lines and in reading order for vertical lines. | `DividerSize` | `md` |
| `thickness` | Finite line width of at least 1px; omission uses the 1px theme default; hairline takes precedence | `number` | — |
| `hairline` | Scale the theme line width by half; 0.5px with the default theme | `boolean` | `false` |
| `color` | Line color; defaults to the theme border color | `string` | — |
| `opacity` | Opacity of the entire divider, including text, from 0 to 1; zero preserves layout | `number` | — |

### Divider Slots

| Slot | Description |
| --- | --- |
| `default` | Custom divider content; overrides description |

## Types

```ts
import { Divider, type DividerProps, type DividerInstance } from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-divider-border-width` | `1px` | `border-inline-start-width`, `border-top-width` |
| `--mp-divider-color` | `var(--mp-sys-color-border-default)` | `border-inline-start-color`, `border-top-color` |
| `--mp-divider-orientation-horizontal-inset-lg` | `32px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-md` | `24px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-sm` | `16px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-xl` | `40px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-xs` | `12px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-spacing-lg` | `24px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-md` | `16px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-sm` | `12px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-xl` | `32px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-xs` | `8px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-vertical-inset-lg` | `8px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-md` | `6px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-sm` | `4px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-xl` | `12px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-xs` | `2px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-spacing-lg` | `16px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-md` | `12px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-sm` | `8px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-xl` | `24px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-xs` | `4px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-text-align-inset` | `24px` | `height`, `width` |
| `--mp-divider-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-divider-text-padding` | `8px` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-divider-color: var(--mp-sys-color-border-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
