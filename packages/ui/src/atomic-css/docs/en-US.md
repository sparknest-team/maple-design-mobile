# Atomic CSS Setup

Maple provides official **UnoCSS** and **Tailwind CSS** presets that map layout, numeric spacing (`1 = 1px`), border radius, font sizes, and breakpoints to the `mp-` prefix and `--mp-*` theme CSS variables.

- **Choose one generator**: UnoCSS and Tailwind CSS generate identical class names (such as `mp-flex`, `mp-p-16`, `mp-gap-8`, `mp-bg-primary`). Enable one per app.
- **Automatic theme sync**: Dark mode and `ThemeProvider` updates only switch `--mp-*` CSS variables; class names stay unchanged.
- **Without UnoCSS / Tailwind**: Maple also ships built-in semantic utilities for text hierarchy, surface levels, borders, and elevation (such as `mp-content-primary` and `mp-surface-muted`); see [Utilities Overview](/en-US/guide/style/utilities/).

Daily class cheat sheet: [Common Patterns](/en-US/guide/style/atomic-usage/).

---

### UnoCSS (Recommended for Vite)

#### 1. Install

```shell
# playground-ignore
pnpm add -D unocss @maple-design/preset-unocss-vue
```

#### 2. Configure

Create `uno.config.ts` and register the Vite plugin in `vite.config.ts`:

```ts
// playground-ignore
// uno.config.ts
import { presetMaple } from '@maple-design/preset-unocss-vue'
import { defineConfig } from 'unocss'

export default defineConfig({
  presets: [presetMaple()],
})
```

```ts
// playground-ignore
// vite.config.ts
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), UnoCSS()],
})
```

Optional: `presetMaple({ colors, fontSize, breakpoints })`. Pass `false` to disable a group.

#### 3. Import Styles in App Entry

Import UnoCSS's virtual stylesheet in `main.ts` alongside Maple's theme CSS variables:

```ts
// playground-ignore
// main.ts
// 1. Load --mp-* theme variables (choose one matching your component import mode):
import '@maple-design/ui-vue/style' // Full import already includes all variables and built-in utilities
// import '@maple-design/ui-vue/utilities/style' // On-demand import: loads --mp-* variables + semantic utilities only

// 2. Load UnoCSS generated atomic utilities (enables mp-flex, mp-p-16, etc.)
import 'virtual:uno.css'
```

---

### Tailwind CSS

#### 1. Install

```shell
# playground-ignore
pnpm add -D tailwindcss @maple-design/preset-tailwindcss-vue
```

#### 2. Configure & Import (Tailwind v3)

```js
// playground-ignore
// tailwind.config.js
import { presetMaple } from '@maple-design/preset-tailwindcss-vue'

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  presets: [presetMaple()],
}
```

Add Tailwind directives to your global stylesheet (e.g. `src/style.css`) and import it with Maple's theme styles in `main.ts`:

```css
/* playground-ignore */
/* src/style.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```ts
// playground-ignore
// main.ts
import '@maple-design/ui-vue/style' // Or '@maple-design/ui-vue/utilities/style' for on-demand setups
import './style.css'
```

#### 2. Configure & Import (Tailwind v4)

```js
// playground-ignore
// tailwind.config.js
import { presetMaple } from '@maple-design/preset-tailwindcss-vue'

export default {
  presets: [presetMaple({ tailwindVersion: 4 })],
}
```

```css
/* playground-ignore */
/* src/style.css */
@import 'tailwindcss';
@config '../tailwind.config.js';
```

Import Maple's theme styles and `./style.css` in `main.ts`. In Tailwind v4, the prefix uses variant syntax (`mp:p-4`, `mp:bg-primary`, `mp:sm:p-4`), and v3 `corePlugins` shadow exclusions do not apply.

---

### Starter Example

Once either generator is configured, compose `mp-*` utilities directly in component templates:

```vue
<template>
  <div class="mp-flex mp-max-w-md mp-flex-col mp-gap-12 mp-rounded-lg mp-border mp-border-solid mp-border-gray-200 mp-bg-body mp-p-16">
    <h3 class="mp-m-0 mp-text-lg mp-text-primary">My first atomic card</h3>
    <p class="mp-m-0 mp-text-sm">Combine small utilities instead of writing component CSS.</p>

    <div class="mp-flex mp-items-center mp-justify-between mp-gap-8 mp-rounded-md mp-bg-gray-100 mp-p-12">
      <code>mp-flex mp-items-center mp-gap-8</code>
      <span class="mp-text-success">Success</span>
    </div>

    <mp-button class="mp-rounded-md mp-border-0 mp-bg-primary mp-px-16 mp-py-8 mp-text-white hover:mp-opacity-80">
      Save
    </mp-button>
  </div>
</template>
```

Read it from left to right: `mp-` is the Maple prefix; `flex` controls layout; `p/px/py/gap` control spacing; `bg/text/border` control colors; `rounded` controls radius; and `hover:` is a state variant.

### Division with Built-in Semantic Utilities

| Layer | Package / Entry | Scope | Examples |
| --- | --- | --- | --- |
| **UnoCSS / Tailwind Preset** | `@maple-design/preset-unocss-vue` or `@maple-design/preset-tailwindcss-vue` | Layout, spacing, sizing, border radius, breakpoints, theme action/status colors & font sizes | `mp-flex`, `mp-p-16`, `mp-bg-primary`, `mp-text-md`, `sm:mp-flex` |
| **Built-in Semantic Utilities** | `@maple-design/ui-vue/utilities/style` (included in full `style`) | Design-system text hierarchy, surface levels, neutral fills, semantic borders, and elevation | `mp-content-primary`, `mp-surface-muted`, `mp-fill-subtle`, `mp-border-default` |

---

### Theme-Bound Class Catalog

- **Colors**: `mp-bg-body`, `mp-bg-primary`, `mp-text-primary`, `mp-border-primary`, `mp-text-success` …
- **Font sizes**: `mp-text-xs`, `mp-text-sm`, `mp-text-md`, `mp-text-lg` (`--mp-font-size-*`)
- **Spacing / Size**: values map directly to pixels (`1 = 1px`), such as `mp-p-8` (8px), `mp-h-10` (10px), `mp-w-full` (100%)
- **Overflow**: `mp-overflow-hidden`, `mp-truncate`, `mp-line-clamp-2`
- **Breakpoints**: `sm:` `md:` `lg:` `xl:` (768 / 992 / 1200 / 1920, breakpoint prefix itself is unprefixed)

```html
<!-- playground-ignore -->
<template>
  <div class="mp-bg-body mp-content-primary mp-text-md">
    <span class="mp-text-primary">primary</span>
    <div class="mp-bg-primary sm:mp-bg-info md:mp-bg-warning">maple</div>
  </div>
</template>
```

---

### Notes & Cross-Platform Usage

- **Static class scanning**: Do not dynamically interpolate class names like `mp-bg-${status}`; UnoCSS and Tailwind only extract complete literal class strings.
- **Single generator**: Use either UnoCSS or Tailwind CSS per app, never both together.
- **Cedar (Web desktop)**: Cedar provides `@cedar-design/preset-unocss-vue` and `@cedar-design/preset-tailwindcss-vue` (prefix `c-`). Because Tailwind's `prefix` is global and both presets share theme keys, load only the preset for the target app rather than merging Cedar and Maple presets in one generator instance.

## Basic examples

### Basic usage

```demo
../example/basic.en-US.vue
```
