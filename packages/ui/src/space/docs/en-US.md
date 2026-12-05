# Space

Add spacing between adjacent items in a row or column.

## Basic examples

### Basic Use

```demo
../example/demos/en-US/base-use.vue
```

## Appearance and states

### Space Size

Use `:size="12"` for equal spacing, or `:size="[8, 24]"` for an 8px row gap and a 24px column gap. Switching direction keeps those gaps on the same axes.

```demo
../example/demos/en-US/space.vue
```

### xs / sm / md / lg / xl

The default row × column gaps in pixels are xs 4×4, sm 8×6, md 12×8, lg 16×12 and xl 24×16.

```demo
../example/demos/en-US/demo-8.vue
```

## Layout and arrangement

### Vertical

```demo
../example/demos/en-US/vertical.vue
```

### Main-axis alignment comparison

Inherits the nearest native `dir`. `direction="row"` follows reading order; `column` remains top to bottom. justify/align flex-start and flex-end follow their respective flex axes. `size=[rowGap,columnGap]` always describes row and `column` gaps without swapping in RTL. Wrapping and split slots follow content order. Direction changes do not reverse data or recreate children with stable keys.

Compare end, center and space-between alignment while observing how remaining space is allocated.

```demo
../example/demos/en-US/alignment-comparison.vue
```

### Explicit Wrapping

```demo
../example/demos/en-US/wrap.vue
```

### Space Around

```demo
../example/demos/en-US/around.vue
```

### Layout and alignment

Use this example for space. Adjust direction, cross-axis alignment, main-axis distribution and compare the component with the same data. Keep the content unchanged while comparing the available settings.

```demo
../example/demos/en-US/layout-lab.vue
```

## Interaction and control

### Interactive layout

Toggle direction, column gap and wrapping, or add/remove items. Row gap stays 8px; column gap switches between 8px and 24px. Direction does not swap these geometric axes. The narrow preview scrolls horizontally without wrapping.

```demo
../example/demos/en-US/interactive-layout.vue
```

## Separators and wrapping

### Split wrapping and content state

Change wrapping, direction and order after typing a draft. A separator stays with its preceding item and may appear at a line end.

```demo
../example/demos/en-US/split-wrapping.vue
```

## API

### Space Props

| Prop | Description | Type | Default |
| ------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------ |
| `direction` | Lay items out in a row or column | _string_ | `row` |
| `justify` | Main axis arrangement, Can be set to `flex-start` `flex-end` `center` `space-around` `space-between` `space-evenly` | _string_ | `flex-start` |
| `align` | Cross-axis alignment: `stretch`/`center`/`flex-start`/`flex-end`/`baseline`. Omitted values follow `direction`: `row` → `center`, `column` → `stretch` | _string_ | `-` |
| `size` | Preset, length or `[rowGap, columnGap]`. Numbers are pixels. Each array entry is a length. | _string \| number \| [string \| number, string \| number]_ | `md` |
| `wrap` | Wrap items when space runs out | _boolean_ | `false` |
| `block` | Fill the available width. Set to false for inline layout. | _boolean_ | `true` |

### Space Slots

| Slot | Description | Prop |
| ----------- | ---------- | ----- |
| `default` | Content of space | `-` |
| `split` | Range separator | `-` |

## Types

```ts
import { Space, type SpaceProps, type SpaceInstance } from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-space-size-lg-column-gap` | `var(--mp-sys-space-5)` | Component styling |
| `--mp-space-size-lg-row-gap` | `var(--mp-sys-space-6)` | Component styling |
| `--mp-space-size-md-column-gap` | `var(--mp-sys-space-4)` | Component styling |
| `--mp-space-size-md-row-gap` | `var(--mp-sys-space-5)` | Component styling |
| `--mp-space-size-sm-column-gap` | `var(--mp-sys-space-3)` | Component styling |
| `--mp-space-size-sm-row-gap` | `var(--mp-sys-space-4)` | Component styling |
| `--mp-space-size-xl-column-gap` | `var(--mp-sys-space-6)` | Component styling |
| `--mp-space-size-xl-row-gap` | `var(--mp-sys-space-8)` | Component styling |
| `--mp-space-size-xs-column-gap` | `var(--mp-sys-space-2)` | Component styling |
| `--mp-space-size-xs-row-gap` | `var(--mp-sys-space-2)` | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-space-size-lg-column-gap: var(--mp-sys-space-5);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
