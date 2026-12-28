# Color

Semantic color utilities with prefix `mp-` (Cedar uses `c-*`), variables `--mp-*`.  
Full scales: [Palette](/en-US/guide/style/palette/).

```js
// playground-ignore
import '@maple-design/ui-vue/utilities/style'
```

### Class rules

| Class | Variable |
| -------------------------------------------------------------------- | -------------------------- |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)` |
| `mp-*-hover` / `mp-*-pressed` / `mp-*-disabled` | scale 5 / 7 / 3 |
| `mp-bg-primary` etc. | `var(--mp-{hue}-1)` |
| `mp-content-primary` … `mp-content-decorative` | `var(--mp-color-text-*)` |
| `mp-surface-muted` … `mp-fill-strong` | `var(--mp-color-fill-*)` |
| `mp-border-subtle` … `mp-border-strong` | `var(--mp-color-border-*)` |
| `mp-surface-default` / `mp-surface-page` / `mp-surface-raised` | background levels |

`mp-info` maps to `--mp-info-*`. See phone preview for demos.

## Basic examples

### Basic usage

```demo
../example/basic.vue
```
