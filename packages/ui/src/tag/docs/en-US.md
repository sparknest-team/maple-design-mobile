# Tag

Tag is used for marking, categorizing, and filtering. Its API aligns with Cedar Design Web (PC) Tag; corner radius follows theme `--mp-tag-border-radius` by default and supports local `shape` overrides (`pill` or `rounded`).

## Basic examples

### Theme Color

Set the theme color with `status`. Options match Button: `default` `primary` `secondary` `tertiary` `info` `success` `warning` `danger`.

```demo
../example/demos/theme-color-tag.en-US.vue
```

## Appearance and states

### Shape

Use `shape="pill"` for capsule tags or `shape="rounded"` for standard rounded-rectangle tags; omitting `shape` follows `--mp-tag-border-radius` from the active theme.

```demo
../example/demos/round-tag.en-US.vue
```

### Custom Color

Override status colors with `color` and `text-color`. With `variant="outline"`, `color` is used as the border color.

Preset outline stays transparent; loading does not trigger preset fill hover. Dark backgrounds consume bg/bg-hover with instance overrides. Preset icon-color is separate from text-color. Unchecked presets remain neutral, while an explicit color still applies. Preset/custom colors do not guarantee contrast on arbitrary backgrounds.

```demo
../example/demos/custom-color-tag.en-US.vue
```

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Size

Set size with `size`: `xs` `sm` `md` `lg` `xl`.

#### Outline

Use `variant="outline"` for the outline style.

#### Appearance combinations

Use this example for short labels and category markers. Adjust variant, status, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

```demo
../example/demos/appearance-lab.en-US.vue
```

## Content and presentation

### Checkable


Make the tag toggleable with `checkable` and `v-model`.

```demo
../example/demos/checkable-tag.en-US.vue
```

### Icon

Customize the leading icon with the `icon` slot, and the close icon with `close-icon`.

```demo
../example/demos/icon-tag.en-US.vue
```

## Interaction and control

### Closable


Close buttons support Space / Enter without selecting the tag. Selectable tags also support Space / Enter. Controlled checked is accepted by the parent; otherwise the component stores its state. Loading blocks selection.

Show a close button with `closable`. Use `v-model:show` or manage a list yourself.

The application updates controlled show / checked values. Hiding retains the fade-out effect; class / style apply to the actual tag. CSS variables customize mobile touch sizing.

```demo
../example/demos/closable-tag.en-US.vue
```

### Loading

Show a loading state with `loading`.

```demo
../example/demos/loading-tag.en-US.vue
```

## API


Loading preserves the checked state and exposes disabled and busy semantics on checkable tags. If loading starts while the close control has focus, focus moves to the tag. Independent interactive controls in the content do not toggle the tag.

The close button name defaults to the current locale’s close text and can be overridden with `close-button-aria-label`. The tag root remains single-line; `nowrap` mainly enables the inner truncation wrapper and does not control multiline wrapping.

### Tag Props

Use ordinary `v-model`. `modelValue` is a selectable tag's boolean checked state. `defaultValue` initializes uncontrolled state once; later changes do not reset it. Explicit binding takes precedence, without initialization `update:modelValue`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Theme color: `default` `primary` `secondary` `tertiary` `info` `success` `warning` `danger` | _string_ | `default` |
| `variant` | Variant (SurfaceVariant) | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` |
| `size` | Size: `xs` `sm` `md` `lg` `xl` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `shape` | Geometric shape; follows theme `--mp-tag-border-radius` by default | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `show` | Visibility (v-model) | _boolean_ | `true` |
| `default-show` | Default visibility | _boolean_ | `true` |
| `loading` | Loading state | _boolean_ | `false` |
| `closable` | Whether closable | _boolean_ | `false` |
| `close-button-aria-label` | Accessible name of the close button; defaults to the current locale | `string` | `—` |
| `checkable` | Whether checkable | _boolean_ | `false` |
| `model-value` | Checked state when checkable (v-model) | _boolean_ | `true` |
| `default-value` | Default checked state when checkable | _boolean_ | `true` |
| `nowrap` | Whether to enable the content truncation wrapper; the root remains single-line | _boolean_ | `false` |
| `color` | Custom background (border color when outline) | _string_ | `-` |
| `text-color` | Custom text color | _string_ | `-` |

### Tag Events

| Event | Description | Arguments |
| --- | --- | --- |
| `update:show` | Visibility changed | `(show: boolean)` |
| `update:model-value` | Checked state changed (checkable) | `(checked: boolean)` |
| `close` | Close button clicked | `(event: MouseEvent)` |
| `check` | Checked state toggled (checkable) | `(checked: boolean, event: MouseEvent)` |

### Tag Slots

| Slot | Description |
| --- | --- |
| `default` | Tag content |
| `icon` | The prepend icon of alert |
| `close-icon` | Custom close icon |

## Types

```ts
import { Tag, type TagProps, type TagShape, type TagInstance } from '@maple-design/ui-vue'
```

```ts
type TagStatus = 'default' | 'primary' | 'secondary' | 'tertiary' | 'info' | 'success' | 'warning' | 'danger'
type TagSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type TagVariant = 'default' | 'outline'
type TagShape = 'default' | 'rounded' | 'pill'
```

## CSS Variables

The complete public contract is the `--mp-tag-*` set in `style/token.less`. Customize it with [ThemeProvider](/en-US/components/theme-provider/). Cedar uses the same logical names with a different brand prefix.

Status text and outline borders use the corresponding theme semantic colors with light colored fills. Unselected tags remain neutral; selected status colors take precedence over hover. The neutral background switches between fill-2 and fill-3. color takes precedence over status. Keep text readable on custom backgrounds and set text-color when needed.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-tag-background-color-not-checked-hover` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-tag-blue-background-color` | `var(--mp-blue-1)` | `background-color` |
| `--mp-tag-blue-background-color-hover` | `var(--mp-blue-2)` | `background-color` |
| `--mp-tag-blue-border-color` | `transparent` | `border-color` |
| `--mp-tag-blue-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-blue-icon-color` | `var(--mp-blue-6)` | `color` |
| `--mp-tag-blue-text-color` | `var(--mp-blue-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-tag-border-type` | `solid` | `border` |
| `--mp-tag-border-width` | `var(--mp-sys-border-width)` | `border`, `line-height` |
| `--mp-tag-brand-background-color` | `var(--mp-brand-1)` | `background-color` |
| `--mp-tag-brand-background-color-hover` | `var(--mp-brand-2)` | `background-color` |
| `--mp-tag-brand-border-color` | `transparent` | `border-color` |
| `--mp-tag-brand-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-brand-icon-color` | `var(--mp-brand-6)` | `color` |
| `--mp-tag-brand-text-color` | `var(--mp-brand-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-close-font-size` | `var(--mp-tag-size-md-font-size)` | `font-size` |
| `--mp-tag-close-margin-left` | `var(--mp-sys-space-3)` | `margin-inline-start` |
| `--mp-tag-custom-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-tag-cyan-background-color` | `var(--mp-cyan-1)` | `background-color` |
| `--mp-tag-cyan-background-color-hover` | `var(--mp-cyan-2)` | `background-color` |
| `--mp-tag-cyan-border-color` | `transparent` | `border-color` |
| `--mp-tag-cyan-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-cyan-icon-color` | `var(--mp-cyan-6)` | `color` |
| `--mp-tag-cyan-text-color` | `var(--mp-cyan-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-tag-default-background-color-hover` | `var(--mp-sys-color-fill-default)` | `background-color` |
| `--mp-tag-default-border-color` | `transparent` | `border-color` |
| `--mp-tag-default-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-default-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tag-default-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-tag-fade-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |
| `--mp-tag-gold-background-color` | `var(--mp-gold-1)` | `background-color` |
| `--mp-tag-gold-background-color-hover` | `var(--mp-gold-2)` | `background-color` |
| `--mp-tag-gold-border-color` | `transparent` | `border-color` |
| `--mp-tag-gold-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-gold-icon-color` | `var(--mp-gold-6)` | `color` |
| `--mp-tag-gold-text-color` | `var(--mp-gold-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-gray-background-color` | `var(--mp-gray-2)` | `background-color` |
| `--mp-tag-gray-background-color-hover` | `var(--mp-gray-3)` | `background-color` |
| `--mp-tag-gray-border-color` | `transparent` | `border-color` |
| `--mp-tag-gray-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-gray-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tag-gray-text-color` | `var(--mp-sys-color-content-secondary)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-green-background-color` | `var(--mp-green-1)` | `background-color` |
| `--mp-tag-green-background-color-hover` | `var(--mp-green-2)` | `background-color` |
| `--mp-tag-green-border-color` | `transparent` | `border-color` |
| `--mp-tag-green-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-green-icon-color` | `var(--mp-green-6)` | `color` |
| `--mp-tag-green-text-color` | `var(--mp-green-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-icon-margin-right` | `var(--mp-sys-space-3)` | `margin-inline-end` |
| `--mp-tag-lime-background-color` | `var(--mp-lime-1)` | `background-color` |
| `--mp-tag-lime-background-color-hover` | `var(--mp-lime-2)` | `background-color` |
| `--mp-tag-lime-border-color` | `transparent` | `border-color` |
| `--mp-tag-lime-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-lime-icon-color` | `var(--mp-lime-6)` | `color` |
| `--mp-tag-lime-text-color` | `var(--mp-lime-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-magenta-background-color` | `var(--mp-magenta-1)` | `background-color` |
| `--mp-tag-magenta-background-color-hover` | `var(--mp-magenta-2)` | `background-color` |
| `--mp-tag-magenta-border-color` | `transparent` | `border-color` |
| `--mp-tag-magenta-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-magenta-icon-color` | `var(--mp-magenta-6)` | `color` |
| `--mp-tag-magenta-text-color` | `var(--mp-magenta-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-orange-background-color` | `var(--mp-orange-1)` | `background-color` |
| `--mp-tag-orange-background-color-hover` | `var(--mp-orange-2)` | `background-color` |
| `--mp-tag-orange-border-color` | `transparent` | `border-color` |
| `--mp-tag-orange-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-orange-icon-color` | `var(--mp-orange-6)` | `color` |
| `--mp-tag-orange-text-color` | `var(--mp-orange-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-orangered-background-color` | `var(--mp-orangered-1)` | `background-color` |
| `--mp-tag-orangered-background-color-hover` | `var(--mp-orangered-2)` | `background-color` |
| `--mp-tag-orangered-border-color` | `transparent` | `border-color` |
| `--mp-tag-orangered-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-orangered-icon-color` | `var(--mp-orangered-6)` | `color` |
| `--mp-tag-orangered-text-color` | `var(--mp-orangered-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-padding-horizontal` | `8px` | `padding` |
| `--mp-tag-padding-vertical` | `0` | `line-height`, `padding` |
| `--mp-tag-pinkpurple-background-color` | `var(--mp-pinkpurple-1)` | `background-color` |
| `--mp-tag-pinkpurple-background-color-hover` | `var(--mp-pinkpurple-2)` | `background-color` |
| `--mp-tag-pinkpurple-border-color` | `transparent` | `border-color` |
| `--mp-tag-pinkpurple-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-pinkpurple-icon-color` | `var(--mp-pinkpurple-6)` | `color` |
| `--mp-tag-pinkpurple-text-color` | `var(--mp-pinkpurple-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-purple-background-color` | `var(--mp-purple-1)` | `background-color` |
| `--mp-tag-purple-background-color-hover` | `var(--mp-purple-2)` | `background-color` |
| `--mp-tag-purple-border-color` | `transparent` | `border-color` |
| `--mp-tag-purple-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-purple-icon-color` | `var(--mp-purple-6)` | `color` |
| `--mp-tag-purple-text-color` | `var(--mp-purple-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-red-background-color` | `var(--mp-red-1)` | `background-color` |
| `--mp-tag-red-background-color-hover` | `var(--mp-red-2)` | `background-color` |
| `--mp-tag-red-border-color` | `transparent` | `border-color` |
| `--mp-tag-red-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-red-icon-color` | `var(--mp-red-6)` | `color` |
| `--mp-tag-red-text-color` | `var(--mp-red-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-size-lg` | `30px` | `height`, `line-height` |
| `--mp-tag-size-lg-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-tag-size-md` | `26px` | `height`, `line-height` |
| `--mp-tag-size-md-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-tag-size-sm` | `22px` | `height`, `line-height` |
| `--mp-tag-size-sm-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tag-size-xl` | `34px` | `height`, `line-height` |
| `--mp-tag-size-xl-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-tag-size-xs` | `18px` | `height`, `line-height` |
| `--mp-tag-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tag-status-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-tag-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-tag-status-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-tag-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-tag-status-primary-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-tag-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-tag-status-secondary-background-color` | `var(--mp-sys-color-status-secondary)` | `background-color` |
| `--mp-tag-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-tag-status-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-tag-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-tag-status-tertiary-background-color` | `var(--mp-sys-color-status-tertiary)` | `background-color` |
| `--mp-tag-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-tag-status-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-tag-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-tag-text-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-tag-variant-default-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-tag-variant-default-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-tag-variant-outline-default-border-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-tag-variant-outline-default-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-tag-variant-outline-status-danger-color` | `var(--mp-sys-color-content-danger)` | `border`, `color` |
| `--mp-tag-variant-outline-status-info-color` | `var(--mp-sys-color-content-info)` | `border`, `color` |
| `--mp-tag-variant-outline-status-primary-color` | `var(--mp-sys-color-content-brand)` | `border`, `color` |
| `--mp-tag-variant-outline-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `border`, `color` |
| `--mp-tag-variant-outline-status-success-color` | `var(--mp-sys-color-content-success)` | `border`, `color` |
| `--mp-tag-variant-outline-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `border`, `color` |
| `--mp-tag-variant-outline-status-warning-color` | `var(--mp-sys-color-content-warning)` | `border`, `color` |
| `--mp-tag-variant-tonal-status-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-danger-text-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-tag-variant-tonal-status-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-info-text-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-tag-variant-tonal-status-primary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-brand) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-primary-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-tag-variant-tonal-status-secondary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-secondary) var(--mp-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tag-variant-tonal-status-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-success-text-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-tag-variant-tonal-status-tertiary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-tertiary) var(--mp-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-tertiary-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-tag-variant-tonal-status-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-warning-text-color` | `var(--mp-sys-color-content-warning)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-tag-blue-border-color: transparent;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.
