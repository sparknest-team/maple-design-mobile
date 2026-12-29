# Common Patterns

Daily `mp-*` atomic class cheat sheet. For UnoCSS / Tailwind preset setup and token mappings, see [Atomic CSS Setup](/en-US/guide/style/atomic-css/).

- **Always prefixed**: Every class carries the `mp-` prefix; no unprefixed aliases
- **Pixel scale**: Numeric spacing and sizing follow `1 = 1px`, e.g. `mp-p-8` = `8px`, `mp-h-40` = `40px`
- **State variants**: Write variants first, such as `hover:mp-opacity-80` and `focus:mp-border-primary`
- **Breakpoints**: Breakpoints themselves remain unprefixed (`sm:mp-flex`, `md:mp-p-24`)
- **Static scanning**: Do not dynamically interpolate class names like `` `mp-bg-${status}` ``; UnoCSS and Tailwind only extract complete literal class strings

UnoCSS and Tailwind share the **exact same class names**; enable one generator per app.

### Layout

| Kind | Common classes |
| --- | --- |
| Display | `mp-block` `mp-inline-block` `mp-inline-flex` `mp-flex` `mp-grid` `mp-hidden` |
| Flex direction | `mp-flex-row` `mp-flex-col` `mp-flex-wrap` |
| Main axis | `mp-justify-start` `mp-justify-center` `mp-justify-between` `mp-justify-end` |
| Cross axis | `mp-items-start` `mp-items-center` `mp-items-stretch` `mp-items-end` |
| Flex sizing | `mp-flex-1` `mp-flex-none` `mp-shrink-0` `mp-grow` |
| Grid | `mp-grid-cols-2` `mp-grid-cols-3` `mp-grid-cols-4` `mp-col-span-2` |

```html
<!-- playground-ignore -->
<div class="mp-flex mp-items-center mp-justify-between mp-gap-8">
  <span>Left title</span>
  <span>Right action</span>
</div>
```

### Position

| Kind | Common classes |
| --- | --- |
| Mode | `mp-relative` `mp-absolute` `mp-fixed` `mp-sticky` `mp-static` |
| Edges | `mp-inset-0` `mp-top-0` `mp-right-0` `mp-bottom-0` `mp-left-0` |
| Stacking | `mp-z-0` `mp-z-10` `mp-z-20` `mp-z-50` |

Edge offsets follow the pixel scale: `mp-top-8` equals `8px`.

### Spacing

| Kind | Common classes |
| --- | --- |
| `margin` | `mp-m-0` `mp-m-16` `mp-mt-8` `mp-mx-16` `mp-my-8` `mp-m-auto` `mp-ml-auto` |
| `padding` | `mp-p-16` `mp-px-12` `mp-py-8` `mp-pt-24` |
| `gap` | `mp-gap-8` `mp-gap-12` `mp-gap-x-16` `mp-gap-y-12` |

Directions: `t` top / `r` right / `b` bottom / `l` left / `x` horizontal / `y` vertical.

### Size

| Kind | Common classes |
| --- | --- |
| Pixel width / height | `mp-w-40` `mp-h-40` `mp-w-full` `mp-h-full` `mp-w-auto` `mp-h-auto` |
| Fractions | `mp-w-1/2` `mp-w-1/3` `mp-h-1/2` |
| Viewport | `mp-w-screen` `mp-h-screen` `mp-min-h-screen` |
| Constraints | `mp-min-w-0` `mp-max-w-md` `mp-min-h-0` `mp-max-h-full` |

`mp-h-10` is **`10px`**, not `10%`. Use `mp-h-full` or `mp-h-1/2` for percentages.

### Overflow

| Kind | Common classes |
| --- | --- |
| `overflow` | `mp-overflow-hidden` `mp-overflow-auto` `mp-overflow-scroll` `mp-overflow-visible` |
| Single axis | `mp-overflow-x-auto` `mp-overflow-y-auto` `mp-overflow-x-hidden` |
| Single-line | `mp-truncate` (pair with `mp-min-w-0` on shrinking flex items) |
| Multi-line | `mp-line-clamp-1` `mp-line-clamp-2` `mp-line-clamp-3` |

```html
<!-- playground-ignore -->
<div class="mp-flex mp-items-center mp-justify-between mp-gap-12">
  <span class="mp-min-w-0 mp-flex-1 mp-truncate">A long title that truncates with an ellipsis without pushing out trailing actions</span>
  <span class="mp-shrink-0">Active</span>
</div>
```

### Typography

| Kind | Common classes |
| --- | --- |
| Align | `mp-text-left` `mp-text-center` `mp-text-right` |
| Theme font size | `mp-text-xs` `mp-text-sm` `mp-text-md` `mp-text-lg` |
| Weight | `mp-font-normal` `mp-font-medium` `mp-font-semibold` `mp-font-bold` |
| Line height | `mp-leading-none` `mp-leading-tight` `mp-leading-normal` |
| Whitespace | `mp-whitespace-nowrap` `mp-whitespace-pre-wrap` |
| Wrap | `mp-break-words` `mp-break-all` |

Do not confuse font-size classes with built-in semantic text colors (`mp-content-primary` … `mp-content-decorative`).

### Color

Theme color classes set only the matching property. Pair border colors with border width and style classes.

| Use | Common classes |
| --- | --- |
| Background | `mp-bg-body` `mp-bg-surface` `mp-bg-surface-raised` `mp-bg-surface-muted` `mp-bg-primary` `mp-bg-success` `mp-bg-warning` `mp-bg-danger` `mp-bg-info` `mp-bg-disabled` |
| Text | `mp-text-primary` `mp-text-success` `mp-text-white` |
| Border color | `mp-border-primary` `mp-border-danger` |

Built-in semantic tiers (`mp-content-primary`, `mp-fill-subtle`, `mp-border-default`, `mp-surface-page`) live on [Color Utilities](/en-US/guide/style/color/). Raw scales live on [Palette](/en-US/guide/style/palette/).

```html
<!-- playground-ignore -->
<div class="mp-border mp-border-solid mp-border-primary">primary border</div>
<mp-button class="mp-bg-primary mp-text-white hover:mp-opacity-80">Save</mp-button>
```

### Border

| Kind | Common classes |
| --- | --- |
| Width | `mp-border` `mp-border-0` `mp-border-2` `mp-border-t` `mp-border-b` |
| Style | `mp-border-solid` `mp-border-dashed` `mp-border-none` |

### Rounded

| Common classes | Note |
| --- | --- |
| `mp-rounded-none` `mp-rounded-sm` `mp-rounded-md` `mp-rounded-lg` `mp-rounded-xl` `mp-rounded-full` | Standard radius scale (`sm / md / lg` map to `--mp-sys-radius-*`) |
| `mp-rounded-pill` `mp-rounded-card` `mp-rounded-control` `mp-rounded-popup` | Design-system archetype radii |
| `mp-rounded-t-md` `mp-rounded-l-lg` | Single-side corner radius |

### Variants

| Kind | Syntax |
| --- | --- |
| Interaction | `hover:mp-opacity-80` `focus:mp-border-primary` `active:mp-opacity-70` `disabled:mp-opacity-40` |
| Breakpoints | `sm:mp-flex` `md:mp-p-24` `lg:mp-grid-cols-3` `xl:mp-max-w-screen` |

Breakpoints: `sm` 768px / `md` 992px / `lg` 1200px / `xl` 1920px.

### Related Guides

| Topic | Where to look |
| --- | --- |
| Shadow elevation | [Elevation](/en-US/guide/style/) (`mp-shadow-*` is excluded by presets) |
| Semantic color tiers | [Color Utilities](/en-US/guide/style/color/) |
| 1–10 palette ramps | [Palette](/en-US/guide/style/palette/) |
| Preset setup | [Atomic CSS Setup](/en-US/guide/style/atomic-css/) |

## Basic examples

### Basic usage

```demo
../example/basic.en-US.vue
```
