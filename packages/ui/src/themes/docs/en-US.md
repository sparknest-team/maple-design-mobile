# Theme Customization

Start with a built-in theme or `Themes.fromSeed`, then override the public CSS variables you need. Themes control colors, corners, shadows, and fonts; use [SafeArea](/en-US/components/safe-area/) for device-edge spacing.

One `ThemeProvider` boundary manages themes and CSS variables for an entire application or a subtree. A provider around the application defines its global theme, while nested providers create local boundaries with the same inheritance rules without mutating `html` or affecting other application roots.

## Choose an approach

| Goal | Recommended approach | Scope & rationale |
| --- | --- | --- |
| Switch default light / dark mode | `<mp-theme-provider :theme="mode">` (`'light' \| 'dark'`) or `Themes.default[mode]` | Uses the built-in default teal system directly—no need to call `fromSeed` |
| Apply a built-in brand skin across the app | `<mp-theme-provider :theme="Themes.firefly[mode]">` | Enables Firefly dual-accent styling (yellow-green primary buttons + violet selection accents + capsule geometry) in light and dark modes |
| Customize your own brand color, radius, or density | Pre-generate light/dark maps via `Themes.fromSeed({ primary, accent, mode, ... })` and pass to `:theme` | **Recommended for custom brands**: derives 10-step OKLCH ramps, selection surfaces, and accessible auto-contrast button ink from a single seed |
| Restyle a shared structural family (all popups or options) | Override System archetype tokens such as `--mp-sys-popup-border-radius` via `:style-vars` | Updates all floating sheets, dropdown options, and shared internal sub-panels in one line |
| Customize a local region or single component | `<mp-theme-provider :style-vars="…">` overriding public component tokens such as `--mp-button-border-radius` | Tightest blast radius; see the layer guide below and each component's `CSS Variables` table |

## Basic examples

### Built-in theme preview

Switch the brand and light/dark mode in the theme menu to compare the same booking form across editable fields, selections, switches, and validation states. Submission stays local.

```demo
../example/BrandForm.en-US.vue
```

## Local themes and customization

### Local customization

Choose a color. Only the customized button changes; the other button follows the page theme. This example overrides button colors and corners without changing the global theme.

```demo
../example/LocalTheme.en-US.vue
```

### Dynamic seed themes (fromSeed)

When built-in presets do not match your brand palette, generate complete light and dark themes from a single `primary` seed (or a dual `primary + accent` pair) with `Themes.fromSeed`.

```demo
../example/SeedTheme.en-US.vue
```

## Brands and states

### Firefly button surfaces

Keep the existing status × variant API: yellow primary, neutral secondary and violet tertiary. Switch the card surface to compare transparent buttons, then inspect violet selection and focus across the related controls.

```demo
../example/en-US/FireflyScenes.vue
```

### More component states

Expand a group when you need to compare field variants, sizes, disabled, readonly, error or upload states. Controls remain available so you can restore the example.

```demo
../example/ThemeDetails.en-US.vue
```

## ThemeProvider examples

### Variable overrides

```demo
../../theme-provider/example/demos/basic.en-US.vue
```

### Application roots and nesting

```demo
../../theme-provider/example/demos/local-theme.en-US.vue
```

```vue
<mp-theme-provider :theme="mode">
  <App />
  <mp-theme-provider theme="light"><Preview /></mp-theme-provider>
</mp-theme-provider>
```

Omit `theme` to inherit. Use `'light'`, `'dark'`, or a `Themes` / `fromSeed` token object for an explicit boundary. Explicit themes replace inherited presets and re-evaluate loaded component aliases, while `style-vars` overrides continue to inherit inward (inner keys win, and `null` clears overrides at the current layer). `tag` changes the wrapper; use a suitable layout host or `display: contents` where necessary.

Library declarative popups inherit their owning Vue provider across `body`, custom `popup-container`, and inline targets. Imperative services created outside a provider need a `popup-container` inside the themed region. Third-party `Teleport` targets need an explicit theme host; foreign documents must load the library styles.

## Application usage

### 1. Built-in presets and light/dark switching

| Theme | Light | Dark | Style |
| --- | --- | --- | --- |
| Default | `Themes.default.light` (or `theme="light"`) | `Themes.default.dark` (or `theme="dark"`) | Teal primary actions and balanced neutral hierarchy |
| Firefly | `Themes.firefly.light` | `Themes.firefly.dark` | Yellow-green primary buttons, violet interactive accents, dark-blue text, and rounded fields |

When using the default teal palette, pass `<mp-theme-provider :theme="isDark ? 'dark' : 'light'">` or `:theme="Themes.default[mode]"` directly—you do not need `Themes.fromSeed({ mode })`. Firefly light follows brand styling; dark is a Maple adaptation. Business code loads custom brand fonts; system fallback applies otherwise.

#### Firefly color roles and component APIs

| Purpose | Maple usage | Brand role |
| --- | --- | --- |
| Yellow solid primary action | `status="primary" variant="default"` | `primary` |
| Neutral secondary action | `status="secondary"` | `secondary` |
| Violet auxiliary solid action | `status="tertiary" variant="default"` | `tertiary` (Firefly dual-color extension) |
| Violet text action | `status="tertiary" variant="text"` | `text` |
| Neutral text action | `status="default" variant="text"` | `text_secondary` |
| Yellow text on dark surfaces | `status="primary" variant="text"` | `text_bg` |

Yellow primary stays `#EAFF68`. Auxiliary purple fill uses `#CFC7FF`; light-mode text uses `#9A89EB`. `secondary` is neutral, not purple. `text` / `outline` stay transparent without extra supporting button backgrounds. Selection, focus, sliders, date ranges, and emphasized links follow `--mp-sys-color-accent` in auxiliary purple, while body copy retains readable dark text adaptation.

### 2. Generate brand themes with Themes.fromSeed

Separate **theme customization** from **theme switching**: `Themes.fromSeed(...)` performs **theme customization** (deriving static CSS custom property maps `StyleVars` once at module initialization), while `<mp-theme-provider :theme="customBrand[mode]">` performs **runtime theme switching** (an O(1) object reference switch with zero runtime CSS-in-JS computation). Pre-generate `light` and `dark` maps at module scope so mode switching matches built-in presets:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Themes } from '@maple-design/ui-vue'

const customBrand = {
  light: Themes.fromSeed({ primary: '#6366f1', mode: 'light', radius: 'lg' }),
  dark: Themes.fromSeed({ primary: '#6366f1', mode: 'dark', radius: 'lg' }),
}

const mode = ref<'light' | 'dark'>('light')
</script>

<template>
  <mp-theme-provider :theme="customBrand[mode]">
    <div class="app-page">
      <App />
    </div>
  </mp-theme-provider>
</template>
```

### 3. Set page background and text

Configure component themes together with business page backgrounds on the root element inside `ThemeProvider`:

```css
.app-page {
  color: var(--mp-sys-color-content-primary);
  background-color: var(--mp-sys-color-surface-page);
  color-scheme: var(--mp-color-scheme);
}
```

### 4. Override theme variables

Extend an existing theme, using corresponding bases for light/dark. The following adjusts only button corners:

```vue
<script setup>
import { ref } from 'vue'
import { Themes } from '@maple-design/ui-vue'
const mode = ref('dark')
</script>
<template>
  <mp-theme-provider :theme="Themes.firefly[mode]" :style-vars="{ '--mp-button-border-radius': '12px' }">
    <App />
  </mp-theme-provider>
</template>
```

## Corner Radius and Shape Hierarchy

Maple separates control corner geometry into three orthogonal layers so brand presets and per-instance geometric overrides work together without conflict:

| Layer | Control | Design intent & when to use |
| --- | --- | --- |
| Theme default radius | `--mp-sys-radius-sm / md / lg / pill` (or `Themes.fromSeed({ radius })`) and `--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius` | Owns platform and brand corner defaults (for example mobile `Search` defaults to `sys-radius-pill`, and `Themes.firefly` sets capsule buttons via `--mp-button-border-radius`) without requiring template changes. |
| Local geometric intent | Component `shape` prop (`'default' \| 'rounded' \| 'pill' \| 'circle'` on `Button`; `'default' \| 'rounded' \| 'pill'` on `ButtonGroup`, `Tag`, and `Search`) | `'default'` inherits the active theme radius token; pass `shape="circle"`, `shape="pill"`, or `shape="rounded"` for circular icon buttons, pill tags, or rectangular overrides inside `Themes.firefly`. |
| Visual surface hierarchy | Component `variant` prop (`default`, `outline`, `tonal`, `text`, etc.) | Controls fill, border, and foreground emphasis only, never outer corner roundness, and composes freely with any `shape`. |

## Unit conversion (mobile viewport scaling)

When a mobile H5 application uses `postcss-px-to-viewport` or `postcss-pxtorem` for proportional screen scaling, build-time PostCSS plugins cannot rewrite `px` literals inside runtime JavaScript theme objects. Maple provides mobile-specific helpers for those projects:

`Themes.toRem(theme, { rootFontSize, unitPrecision })` and `Themes.toViewport(theme, { viewportWidth, viewportUnit, unitPrecision })` return new objects scaled from `16px` and `375px` respectively (precision `6`, viewport unit `vmin`). The reference size must be finite and positive, precision an integer from `0` to `100`, and the unit a valid CSS viewport unit; invalid options throw `RangeError`.

`Themes.convert(theme, converter)` replaces `px` numbers in values as text. The callback receives a signed numeric string and returns the replacement. It is not a CSS parser—matching text in strings and URLs is also replaced—so pass only dimension variables suitable for conversion. Desktop web apps use responsive grids with fixed control sizing and do not need viewport unit conversion.

## Finding variables and override boundaries

| Stack level | Example | Use case & boundary |
| --- | --- | --- |
| Foundation ramps | `--mp-primary-1` … `--mp-primary-10`, `--mp-brand-1` … `--mp-brand-10` | Standard CSS color values (`#hex`, `rgb()`, `oklch()`) forming base color and neutral scales; prefer deriving them via `Themes` or `fromSeed` |
| System roles & shared archetypes | `--mp-sys-color-content-primary`, `--mp-sys-color-accent`, `--mp-sys-popup-border-radius`, `--mp-sys-option-border-radius`, `--mp-sys-control-border-radius` | Unify page/text roles, selection accents, and **restyle all popups, options, and shared internal sub-panels globally in one line** |
| Public Component variables | `--mp-button-primary-color`, `--mp-button-border-radius`, `--mp-field-border-radius` | Target a single component or form field shell without side effects |
| Internal variables | `--mp-internal-*` and private `_components/*` registers | **Never override**: reserved for internal state registers, parent–child layout math, and JS runtime measurements; rejected by `StyleVars` types and theme contract gates |

All color variables use standard CSS `<color>` values (bare RGB channel tuples are not supported), and dimension tokens require explicit CSS units. `--mp-sys-font-family` is the font entry; applications supply custom font files.

See [Design Tokens and CSS Variables](/en-US/guide/design-tokens/) for the complete shared archetype catalog (`control-*`, `popup-*`, `option-*`, `surface-card-*`) and the `CSS Variables` section at the bottom of each component page for public per-component variables. For form interaction, see [Form](/en-US/components/form/).

## Installation and defaults

```ts
import { ThemeProvider } from '@maple-design/ui-vue'
app.use(ThemeProvider)
ThemeProvider.setPropsDefaults({ theme: 'light', tag: 'section', styleVars: () => ({}) })
```

Defaults apply to subsequently created instances; explicit props take precedence. Variable objects are copied for each instance. SSR renders the same theme boundary as the client, without retaining theme state across requests.

## API

### Themes.fromSeed(seed, options?)

Derives 10-step perceptual OKLCH color ramps, surface contrast tiers, corner scales, elevation shadows, backdrop blur, and mobile touch density from a concise seed object, returning a `StyleVars` map ready for `<mp-theme-provider :theme="...">`:

| Field | Description | Type | Default |
| --- | --- | --- | --- |
| `primary` | Primary brand seed driving primary actions, `--mp-primary-1…10` / `--mp-brand-1…10` ramps, and auto-contrast solid button ink (accepts standard CSS `#hex`, `rgb()` / `rgba()`, `hsl()` / `hsla()`, or `oklch()`; translucent inputs are normalized to opaque ramp steps) | `string` | `'#00bebe'` |
| `accent` | Cross-component interactive accent seed for checkboxes, radios, switches, sliders, focus rings, selected options, and active dates (defaults to `primary` when omitted) | `string` | Follows `primary` |
| `mode` | Color scheme mode (automatically inferred as `'dark'` when omitted and a low-luminance `surface` `< 0.22` is supplied) | `'light' \| 'dark'` | `'light'` |
| `surface` | Base page canvas color (`--mp-sys-color-surface-page`), automatically deriving hue-tinted 10-step neutral ramps and dark-mode elevated container surfaces | `string` | Light `'#ffffff'` / dark `'#17171a'` |
| `content` | Base primary ink color (`--mp-sys-color-content-primary`), deriving text alpha hierarchy plus neutral fill and border ramps; automatically adapts to a hue-matched high-contrast readable ink if a shared dark/light `content` seed lacks contrast against `surface` | `string` | Light `'#1d2129'` / dark `'#f2f3f5'` |
| `info` | Informational status color seed (derives `--mp-info-1…10`, `--mp-blue-1…10`, and accessible foreground/on-solid ink) | `string` | `'#3491fa'` |
| `success` | Success status color seed (derives `--mp-success-1…10` and accessible foreground/on-solid ink) | `string` | `'#00b42a'` |
| `warning` | Warning status color seed (derives `--mp-warning-1…10` and accessible foreground/on-solid ink) | `string` | `'#ff7d00'` |
| `danger` | Danger/error status color seed (derives `--mp-danger-1…10` and accessible foreground/on-solid ink) | `string` | `'#f53f3f'` |
| `radius` | Global corner radius preset or four-step custom map (retains system baseline `sm: 2px, md: 4px, lg: 8px, pill: 999px` when omitted) | `ThemeRadiusPreset \| { sm?: string; md?: string; lg?: string; pill?: string }` | — |
| `borderWidth` | Shared control and popup border thickness (`--mp-sys-border-width`, requires explicit CSS units such as `'1.5px'`) | `string` | — (system `'1px'`) |
| `shadow` | Popup and card elevation shadow preset or three-step custom map (`--mp-sys-shadow-sm / md / lg`) | `ThemeShadowPreset \| { sm?: string; md?: string; lg?: string }` | — |
| `backdropBlur` | Popup frosted-glass blur preset or custom filter length (e.g. `'12px'` or `'blur(12px)'`; non-zero blur automatically switches `raised` and `overlay` surfaces to translucent fills) | `ThemeBlurPreset \| string` | — |
| `density` | Five-step control height density preset or per-size map (`--mp-sys-control-height-xs…xl`) | `ThemeDensityPreset \| Partial<Record<'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl', string>>` | — |
| `fontFamily` | Scoped font family (`--mp-sys-font-family`) | `string` | — |
| `recipe` | Fine-grained soft fill `color-mix` ratios and interactive state opacities | `ThemeSeedRecipe` | See table below |
| `options.prefix` | Output CSS variable prefix in the optional second `options` argument (also selects mobile `'mp'` vs desktop `'c'` default control heights) | `'mp' \| 'c' \| string` | `'mp'` |

#### radius preset reference

`--mp-sys-radius-sm` styles list options, compact tags, checkboxes, and calendar cells; `--mp-sys-radius-md` drives buttons, input/select controls (`--mp-sys-control-border-radius`), bottom sheets/Popover panels (`--mp-sys-popup-border-radius`), and cards; `--mp-sys-radius-lg` styles large dialogs and sheets; `--mp-sys-radius-pill` styles search bars, switches, badges, and explicit pill shapes:

| Preset | `--mp-sys-radius-sm` | `--mp-sys-radius-md` | `--mp-sys-radius-lg` | `--mp-sys-radius-pill` | Visual character & linked behavior |
| --- | --- | --- | --- | --- | --- |
| Omitted (system default) | `2px` | `4px` | `8px` | `999px` | Standard library corner baseline |
| `'none'` | `0px` | `0px` | `0px` | `0px` | Crisp zero-radius rectangular geometry (including pill tokens) |
| `'sharp'` | `0px` | `2px` | `4px` | `999px` | Minimal micro-chamfered enterprise style |
| `'sm'` | `2px` | `4px` | `6px` | `999px` | Compact, restrained corners |
| `'md'` | `4px` | `8px` | `12px` | `999px` | Balanced modern corners |
| `'lg'` | `8px` | `14px` | `20px` | `999px` | **Generously rounded card/control style** (upgrades buttons, fields, popups, and cards to `14px`) |
| `'xl'` | `12px` | `20px` | `28px` | `999px` | Extra-rounded soft surfaces |
| `'pill'` | `12px` | `24px` | `32px` | `999px` | **Capsule control style**: also binds `--mp-sys-control-border-radius` to `var(--mp-sys-radius-pill)` so buttons and single-line fields remain full capsules even at `56px` / `60px` touch heights while popups and cards stay `24px` rounded panels |

#### shadow, backdropBlur, and density preset reference

| Field | Preset value | Mapped tokens & behavior |
| --- | --- | --- |
| `shadow` | `'none'` / `'flat'` | Sets `--mp-sys-shadow-sm / md / lg` to `'none'` (flat elevation relying on borders) |
| `shadow` | `'crisp'` | Tight, well-defined elevation shadows (`0.10` base alpha in light mode, `0.36` in dark mode) |
| `shadow` | `'soft'` | Diffused ambient elevation shadows (`0.08` base alpha in light mode, `0.42` in dark mode) |
| `shadow` | `'brutal'` | Neo-brutalist zero-blur hard offset shadows (`2px` / `4px` / `6px` solid offsets using primary ink in light mode and `rgba(0, 0, 0, 0.85)` in dark mode) |
| `backdropBlur` | `'none'` | Sets `--mp-sys-backdrop-filter-popup: none` and keeps floating surfaces opaque |
| `backdropBlur` | `'sm'` / `'md'` / `'lg'` | Maps to `'blur(8px)'` / `'blur(14px)'` / `'blur(24px)'` and switches `raised` / `overlay` surfaces to translucent frosted fills (`0.86 / 0.82` in light mode, `0.80 / 0.76` in dark mode) |
| `density` | `'compact'` | Sets `--mp-sys-control-height-xs…xl` on mobile `'mp'` to `38px / 42px / 46px / 50px / 54px` (desktop `'c'`: `24px / 28px / 32px / 36px / 40px`) |
| `density` | `'default'` | Sets `--mp-sys-control-height-xs…xl` on mobile `'mp'` to `44px / 48px / 52px / 56px / 60px` (desktop `'c'`: `28px / 32px / 36px / 40px / 44px`) |
| `density` | `'comfortable'` | Sets `--mp-sys-control-height-xs…xl` on mobile `'mp'` to `48px / 52px / 56px / 60px / 66px` (desktop `'c'`: `32px / 36px / 40px / 44px / 50px`) |

#### recipe color-mix and state opacity fields (ThemeSeedRecipe)

| Sub-field | Target token | Description | Default |
| --- | --- | --- | --- |
| `tonalMix` | `--mp-sys-recipe-tonal-mix` | Status foreground mix percentage for `tonal` soft fills | Light `'12%'` / dark `'18%'` |
| `standardBgMix` | `--mp-sys-recipe-standard-background-mix` | Status background mix percentage for `standard` tinted-outline variants | Light `'8%'` / dark `'14%'` |
| `standardBorderMix` | `--mp-sys-recipe-standard-border-mix` | Status border mix percentage for `standard` tinted-outline variants | Light `'30%'` / dark `'38%'` |
| `hoverOpacity` | `--mp-sys-state-opacity-hover` | Hover state opacity for solid controls | — (system default) |
| `activeOpacity` | `--mp-sys-state-opacity-active` | Active/pressed state opacity for solid controls | — (system default) |
| `plainHoverOpacity` | `--mp-sys-state-plain-opacity-hover` | Hover state opacity for plain/text controls | — (system default) |
| `plainActiveOpacity` | `--mp-sys-state-plain-opacity-active` | Active/pressed state opacity for plain/text controls | — (system default) |

### ThemeProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `theme` | Light/dark mode or preset; inherit when omitted | `ThemeProviderTheme` | — |
| `style-vars` | CSS variables for this boundary; `null` clears the overrides | `StyleVars \| null` | `{}` |
| `tag` | Wrapper element tag | `string` | `'div'` |

The default slot supplies component content. No events.

## Types

```ts
import {
  Themes,
  fromSeed,
  ThemeProvider,
  themeProviderProps,
  type ThemeSeed,
  type ThemeSeedRecipe,
  type FromSeedOptions,
  type ThemeRadiusPreset,
  type ThemeShadowPreset,
  type ThemeDensityPreset,
  type ThemeBlurPreset,
  type ThemeProviderProps,
  type ThemeProviderInstance,
  type ThemeProviderDefaults,
  type ThemeProviderTheme,
  type StyleVarName,
  type StyleVars,
} from '@maple-design/ui-vue'
```

Exports `Themes`, `fromSeed`, `ThemeProvider`, `themeProviderProps`, `ThemeSeed`, `ThemeSeedRecipe`, `FromSeedOptions`, `ThemeRadiusPreset`, `ThemeShadowPreset`, `ThemeDensityPreset`, `ThemeBlurPreset`, `ThemeProviderProps`, `ThemeProviderInstance`, `ThemeProviderDefaults`, `ThemeProviderTheme`, `StyleVarName`, and `StyleVars`. Variables accept full `--mp-*` names or camelCase names with the library prefix; values are CSS strings and dimensions require units.

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
