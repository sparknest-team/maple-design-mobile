# Color Utilities

Built-in semantic color utilities carry the `mp-` prefix (`c-` on Cedar) and map 1:1 to `--mp-sys-color-*` tokens without requiring UnoCSS or Tailwind. For full palette scales, see [Palette](/en-US/guide/style/palette/).

### How to Import

Already included when importing `@maple-design/ui-vue/style`; for on-demand setups, import once in `main.ts` (includes `--mp-*` theme variables automatically):

```ts
// playground-ignore
// main.ts
import '@maple-design/ui-vue/utilities/style'
```

### Class Rules

| Class | CSS Variable | Description |
| --- | --- | --- |
| `mp-content-primary` … `mp-content-decorative`, `mp-content-disabled` | `var(--mp-sys-color-content-primary)` … `var(--mp-sys-color-content-disabled)` | Text and icon foreground hierarchy |
| `mp-content-on-dark` / `mp-content-on-bright` | `var(--mp-sys-color-content-on-dark)` / `var(--mp-sys-color-content-on-bright)` | Contrast foreground on dark / bright fills |
| `mp-surface-page` / `mp-surface-default` / `mp-surface-raised` / `mp-surface-elevated` / `mp-surface-overlay` / `mp-surface-muted` / `mp-surface-disabled` | `var(--mp-sys-color-surface-*)` | Page canvas and container surface backgrounds |
| `mp-fill-subtle` / `mp-fill-default` / `mp-fill-strong` | `var(--mp-sys-color-fill-*)` | Neutral fill levels |
| `mp-border-subtle` / `mp-border-default` / `mp-border-emphasis` / `mp-border-strong` | `var(--mp-sys-color-border-*)` | Semantic border colors (pair with border width and style) |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)` | Status foreground colors (with `-hover` / `-pressed` / `-disabled`) |
| `mp-bg-transparent` | `transparent` | Transparent background |

## Basic examples

### Basic usage

```demo
../example/basic.vue
```
