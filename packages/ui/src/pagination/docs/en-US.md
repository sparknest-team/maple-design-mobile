# Pagination

Pagination with a shared API and container-responsive layout.

## Basic examples

### Basic and two-way binding

```demo
../example/demos/basic.vue
```

## Appearance and states

### Five sizes and elevation


```demo
../example/demos/size.vue
```

### Disabled and hide on single page

```demo
../example/demos/disabled.vue
```

## Pagination modes and information

### Simple mode

In compact mode the current-page input doubles as the jumper. Custom page, ellipsis and jumper prefix/suffix slots apply in full mode.


```demo
../example/demos/simple.vue
```

### Page window and ellipsis

```demo
../example/demos/more-page-size.vue
```

### Totals, page sizes and jumpers

Enter a page and press Enter or leave the field to jump. Out-of-range integers go to the nearest page. Invalid input restores the current page. Page buttons support Tab, Enter and Space, and the current page has `aria-current="page"`.

Compare total labels, page-size selection and page jumpers. Change the available controls and observe their output.

Use `page-size-props.placement` for the page-size selector popup, defaulting to `bottom-start`. The position adjusts when space is limited. This option does not change pagination layout.

```demo
../example/demos/auxiliary-controls-comparison.en-US.vue
```

## Page size, navigation and buttons

### Custom page slots and styles


```demo
../example/demos/custom-page-button.vue
```

## Responsive layout and data changes

### Container width and compact layout

At or below compact-breakpoint, the page list collapses and the page-size selector stays available. Set `:responsive="false"` to keep the full list.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Page numbers and previous/next meanings remain unchanged; default navigation icons follow reading direction. Page entry, disabled boundaries and selection do not change. Business code controls direction for custom icon slots.

```demo
../example/demos/responsive.vue
```

### Data changes and auto adjustment

With `auto-adjust`, changing page size keeps the first visible item in view when possible. An empty result returns to page one. In controlled mode the parent accepts the page update.

```demo
../example/demos/auto-adjust.vue
```

### Full feature controls

```demo
../example/demos/all.vue
```

## API

Use ordinary `v-model`: `modelValue` is the current page, starting at 1; pageSize independently controls items per page. `defaultValue` initializes uncontrolled state once without later resets or initialization `update:modelValue`. When `modelValue` is supplied, the parent value controls the display.

<!-- same-source-api:start -->

### Pagination Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| total | Total item count; required | `number` | `—` |
| model-value | Current page; v-model | `number` | `—` |
| default-value | Initial uncontrolled page | `number` | `1` |
| page-size | Page size; v-model:page-size | `number` | `—` |
| default-page-size | Initial uncontrolled page size | `number` | `10` |
| disabled | Disable all interactions | `boolean` | `false` |
| hide-on-single-page | Hide with at most one page | `boolean` | `false` |
| simple | Explicit simple mode | `boolean` | `false` |
| show-total | Show total | `boolean` | `false` |
| show-more | Append forward jump in full mode | `boolean` | `false` |
| show-jumper | Show separate jumper in full mode; simple mode includes input | `boolean` | `false` |
| show-page-size | Show page size selector | `boolean` | `false` |
| page-size-options | Positive integer size options | `number[]` | `[10, 20, 30, 40, 50]` |
| page-size-props | Optional restricted configuration for the page-size Select. Placement defaults to bottom-start and reaches Trigger through Select.triggerProps for automatic positioning; cannot override pagination values, options or size | `PaginationPageSizeProps` | `—` |
| size | Size of all controls | `'xs' / 'sm' / 'md' / 'lg' / 'xl'` | `'md'` |
| page-item-style | Base numeric page style | `CSSProperties` | `—` |
| active-page-item-style | Additional active numeric page style | `CSSProperties` | `—` |
| base-size | Base threshold for ellipsis in full mode | `number` | `6` |
| buffer-size | Pages on either side of current page | `number` | `2` |
| elevation | Page button shadow; true uses level 2 | `boolean / number` | `false` |
| responsive | Automatically use simple mode by container width | `boolean` | `true` |
| compact-breakpoint | Maximum container width for compact mode, in px | `number` | `480` |
| auto-adjust | Preserve first record on size change; clamp after total shrinks | `boolean` | `true` |

Totals, page numbers and page sizes use JavaScript safe integers. Finite positive values above the safe range are capped at the maximum safe integer and produce a development warning. To bound rendered page controls, base-size is capped at 201 and buffer-size at 100; out-of-range values produce a development warning.

Responsive switches between full and simple layouts preserve the page-jump draft without submitting it. Focus is preserved when both layouts display a jump input. Press Enter or leave the input to submit.

After a keyboard quick jump, if the ellipsis button disappears and the target page is accepted, focus moves to the current page button. Rejected controlled updates or focus moved elsewhere do not steal focus.

auto-adjust requests an adjustment only when total or page-size changes after creation; it does not clamp the initial default-value or controlled model-value to the page count. A controlled parent may reject the request.

### Pagination Events

| Event | Description | Arguments |
| --- | --- | --- |
| update:model-value | Request current page update | `number` |
| change | Committed page change; paired with update:modelValue | `number` |
| update:page-size | Request page size update | `number` |
| page-size-change | Committed size change; paired with update:page-size | `number` |

### Pagination Slots

| Slot | Description | Scope |
| --- | --- | --- |
| total | Total | `{ total: number }` |
| page-item | Numeric page | `{ page: number }` |
| page-item-step | Previous / next | `{ type: 'previous' / 'next' }` |
| page-item-ellipsis | Ellipsis jump | `—` |
| jumper-prepend | Separate jumper prefix | `—` |
| jumper-append | Separate jumper suffix | `—` |

### Pagination Methods

| Method | Description |
| --- | --- |

<!-- same-source-api:end -->

## Types

```ts
import { Pagination, type PaginationProps, type PaginationInstance } from '@maple-design/ui-vue'
```

### PaginationPageSizeProps

Page-size selectors fit selected text/arrow with only item spacing, updating on option/locale changes. `--mp-pagination-select-width` overrides width. Popup menus size independently from option contents.

Both platforms support `disabled?: boolean`, `placement?: 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end'`, `popupContainer?: string | HTMLElement | false`, `class?: string` and `style?: CSSProperties`. Outer disabled takes precedence. Default placement is bottom-start.

Use the documented page-size selector options. page-size, page-size-options and size control the pagination value, options and dimensions.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-pagination-background-color-active` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-pagination-color-active` | `var(--mp-sys-color-content-accent)` | `color` |
| `--mp-pagination-background-color-disabled` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-pagination-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-pagination-color-focus` | `var(--mp-sys-color-accent)` | Component styling |
| `--mp-pagination-focus-offset` | `1px` | Component styling |
| `--mp-pagination-focus-space` | `3px` | `padding` |
| `--mp-pagination-focus-width` | `2px` | Component styling |
| `--mp-pagination-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-pagination-gap` | `var(--mp-sys-space-5)` | `gap` |
| `--mp-pagination-background-color-hover` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-pagination-icon-size` | `16px` | `height`, `width` |
| `--mp-pagination-input-width` | `32px` | `width` |
| `--mp-pagination-item-background-color` | `transparent` | `background` |
| `--mp-pagination-item-border-color` | `transparent` | `border` |
| `--mp-pagination-item-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-pagination-item-border-width` | `var(--mp-sys-control-border-width)` | `border` |
| `--mp-pagination-item-gap` | `var(--mp-sys-space-2)` | `gap`, `padding-inline-start` |
| `--mp-pagination-item-padding` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-pagination-select-width` | `max-content` | `width` |
| `--mp-pagination-size-lg` | `44px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-md` | `36px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-sm` | `28px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-xl` | `52px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-xs` | `24px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-pagination-touch-size` | `44px` | `min-height` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-pagination-background-color-active: var(--mp-sys-color-state-selected);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
