# Utilities Overview

Maple / Cedar share utility structure; **class names must use library prefixes** (`mp-` / `c-`), variables `--mp-*` / `--c-*`.  
No unprefixed aliases and no backward-compat shims.

|  | Maple | Cedar |
| --- | --- | --- |
| Class | `mp-text-1`, `mp-mt-16` | `c-text-1`, `c-mt-16` |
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

## Basic examples

### Basic usage

```demo
../example/basic.vue
```
