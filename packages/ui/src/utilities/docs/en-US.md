# Utilities Overview

Maple / Cedar share utility structure; **class names must use library prefixes** (`mp-` / `c-`), variables `--mp-*` / `--c-*`.
No unprefixed aliases and no backward-compat shims.

|  | Maple | Cedar |
| --- | --- | --- |
| Class | `mp-content-primary`, `mp-mt-16` | `c-text-1`, `c-mt-16` |
| Ship | standalone Utilities + Uno/TW preset | fixed Utilities + Uno/TW preset |
| Token | `--mp-*` | `--c-*` |

### Import

```js
// playground-ignore
import '@maple-design/ui-vue/utilities/style'
```

Theme CSS variables must be loaded.

### Sections

| Page | Content |
| --- | --- |
| [Color](/en-US/guide/style/color/) | Status colors, text / fill / border / bg |
| [Common Utilities](/en-US/guide/style/atomic-usage/) | Flex / spacing / size / overflow / radius |
| [Elevation](/en-US/guide/style/) | `mp-elevation--0` … `--24` |
| [Typography](/en-US/guide/style/typography/) | Full pack on Cedar; Maple uses tokens / atomic CSS |
| [Atomic CSS](/en-US/guide/style/atomic-css/) | Uno / TW install and config |
| [Utility Spec](/en-US/practices/utility-spec/) | Shared conventions |

Palette scales: [Palette](/en-US/guide/style/palette/). Phone preview shows a quick overview.

## Corner Radius and Component Shape Boundaries

- **Custom layout containers**: Use atomic radius utilities or System radius tokens (`--mp-sys-radius-sm / md / lg / pill`).
- **Component defaults & brand skins**: Driven by theme presets (`Themes.default`, `Themes.firefly`) and public component radius tokens (`--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius`); see [Theme Customization](/en-US/themes/) and [Design Token layers](/en-US/guide/design-tokens/).
- **Per-instance geometry**: Use the component `shape` prop (`'default' | 'rounded' | 'pill' | 'circle'`) for bidirectional local overrides rather than overriding component shells with utility classes; `variant` controls surface hierarchy only.

## Basic examples

### Basic usage

```demo
../example/basic.vue
```
