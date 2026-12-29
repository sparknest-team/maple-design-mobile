# Utilities Overview

Maple and Cedar share a unified utility convention: **all class names carry the library prefix** (`mp-` on Maple, `c-` on Cedar) and consume `--mp-*` / `--c-*` CSS variables, with no unprefixed aliases.

Utilities are organized in two layers depending on whether your app uses an atomic CSS generator:

| Layer | Package / Entry | Included Capabilities | When to Use |
| --- | --- | --- | --- |
| **Built-in Semantic Utilities** | `@maple-design/ui-vue/utilities/style` (already included in full `@maple-design/ui-vue/style`) | Semantic text foregrounds (`mp-content-*`), container surfaces (`mp-surface-*`), neutral fills (`mp-fill-*`), semantic borders (`mp-border-*`), elevation (`mp-elevation--*`), plus `--mp-*` theme variables | Apps without UnoCSS / Tailwind, or alongside an atomic CSS generator |
| **UnoCSS / Tailwind Preset** | `@maple-design/preset-unocss-vue` or `@maple-design/preset-tailwindcss-vue` | Full layout (`mp-flex` / `mp-grid`), numeric spacing & sizing (`mp-p-16`, `1 = 1px`), border radius, font sizes, and breakpoints | Apps needing a full atomic layout system (see [Atomic CSS Setup](/en-US/guide/style/atomic-css/)) |

### How to Import

- **Full import setups** (already importing `@maple-design/ui-vue/style`): all `--mp-*` theme variables and built-in semantic utilities are included automatically; no extra import is needed.
- **On-demand setups** (e.g. using `MapleResolver`): import `@maple-design/ui-vue/utilities/style` once in `main.ts` to enable `mp-content-primary`, `mp-surface-muted`, etc. (**this entry already loads all `--mp-*` theme CSS variables and elevation styles automatically; no extra CSS variable file is required**):

```ts
// playground-ignore
// main.ts
import '@maple-design/ui-vue/utilities/style'
```

- **With UnoCSS / Tailwind**: configure the preset and import the generator stylesheet (e.g. `import 'virtual:uno.css'`) as shown in [Atomic CSS Setup](/en-US/guide/style/atomic-css/).

### Sections

| Page | Content |
| --- | --- |
| [Color Utilities](/en-US/guide/style/color/) | Built-in semantic foreground, surface, fill, border, and status color classes |
| [Atomic CSS Setup](/en-US/guide/style/atomic-css/) | Standard 3-step UnoCSS / Tailwind CSS installation, config, and entry imports |
| [Common Patterns](/en-US/guide/style/atomic-usage/) | Daily cheat sheet for Flex, spacing, sizing, overflow, and border radius |
| [Elevation](/en-US/guide/style/) | Elevation shadows `mp-elevation--0` … `mp-elevation--24` |
| [Typography](/en-US/guide/style/typography/) | Font-size tokens and typography boundaries |

Palette scales live in [Palette](/en-US/guide/style/palette/) and are not bundled as utility classes.

## Corner Radius and Component Shape Boundaries

- **Custom layout containers**: Use atomic radius utilities or System radius tokens (`--mp-sys-radius-sm / md / lg / pill`).
- **Component defaults & brand skins**: Driven by theme presets (`Themes.default`, `Themes.firefly`) and public component radius tokens (`--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius`); see [Theme Customization](/en-US/themes/) and [Design Tokens](/en-US/guide/design-tokens/).
- **Per-instance geometry**: Use the component `shape` prop (`'default' | 'rounded' | 'pill' | 'circle'`) for bidirectional local overrides rather than overriding component shells with utility classes; `variant` controls surface hierarchy only.

## Basic examples

### Basic usage

```demo
../example/basic.vue
```
