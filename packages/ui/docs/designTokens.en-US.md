# Design Tokens and CSS Variables

Maple organizes colors, typography, spacing, border radius, motion, and z-index layering through a four-layer CSS custom property (Design Token) architecture, sharing logical token semantics with the desktop library Cedar (`--mp-` in Maple, `--c-` in Cedar).

- For exact per-component variable names, default expressions / selector conditions, and affected CSS properties, see the **`CSS Variables`** section at the bottom of each component page (generated from `style/token.less` alongside scoped override examples).
- For built-in brand presets and `ThemeProvider` usage, see [Theme Customization](/en-US/themes/).

## Four-Layer Model

| Layer | Naming pattern | Responsibility | Application guidance |
| --- | --- | --- | --- |
| Foundation / Reference | `--mp-gray-*`, `--mp-primary-*`, etc. | Raw palettes, neutral ramps, and base scales ("what the raw value is") | Reserved for theme foundations; avoid referencing directly in business CSS |
| System | `--mp-sys-{category}-{role}` | Cross-component semantic roles ("where and why it is used") | Override when customizing global or scoped themes |
| Component | `--mp-{component}-...` | Public customization entry points for a single component | **Preferred entry point for component-level styling** |
| Internal | `--mp-internal-{component}-...` | Private node coordination, runtime measurements, and implementation details | Private implementation details; external reliance is unsupported |

Beyond static `:root` defaults, two runtime patterns appear in components:

- **Instance prop channels**: Variables written inline from component props (for example `--mp-divider-opacity`) pass runtime values to styles and do not necessarily have a global `:root` theme default.
- **Optional overrides with `initial` fallback**: Tokens such as `--mp-sys-font-family` and `--mp-verification-code-cell-height` default to `initial` at `:root`, activating the `var()` fallback at the consumption site (for example following the instance `size` scale or inherited page font). Set the variable back to `initial` on an instance to restore default fallback behavior (avoid `unset`, which inherits custom properties from ancestors).
- **Host safe-area insets**: `--mp-safe-area-top / right / bottom / left` represent runtime host environment values rather than brand theme tokens; manage edge insets with [SafeArea](/en-US/components/safe-area/).

## Selection & Override Guidelines

1. **Customize a single component or local section**: Override the public **Component Token** (such as `--mp-dialog-background-color` or `--mp-button-border-radius`) for a well-bounded change.
2. **Customize a shared structural family (all popups, options, or internal selection panels)**: Override the corresponding **System Archetype Token** (such as `--mp-sys-popup-border-radius`, `--mp-sys-option-border-radius`, or `--mp-sys-color-accent`) or shared `--mp-field-*` token so public components and shared internal sub-panels update together in a single line.
3. **Switch brand presets or light/dark mode**: Wrap the app or subtree with `<mp-theme-provider>` (using `Themes.default` or `Themes.firefly`), or override **System Tokens** at the theme level.
4. **Respect internal implementation boundaries & paired contrast**: Never override `--mp-internal-*` state registers, parent–child layout math, or JS measurement channels (rejected by both `StyleVars` TypeScript types and theme contract checks). Whenever you customize a surface background, verify text, icon, border, and interactive state contrast together.

```css
/* Customize a single dialog without affecting other floating surfaces */
.custom-dialog {
  --mp-dialog-background-color: #fff8ef;
}

/* Update floating surfaces, popup corners, and option corners globally in one place */
.warm-theme {
  --mp-sys-color-surface-raised: #fff8ef;
  --mp-sys-popup-border-radius: 16px;
  --mp-sys-option-border-radius: 8px;
}
```

## System Token Catalog

### Color Roles

| Variable | Default mapping | Intended use |
| --- | --- | --- |
| `--mp-sys-color-surface-page` | `#ffffff / dark: #17171a` | Application page background; not used for modal panels. |
| `--mp-sys-color-surface-default` | `#ffffff / dark: #232324` | Cards, standard containers, and ordinary content surfaces. |
| `--mp-sys-color-surface-raised` | `#ffffff / dark: #2a2a2b` | Elevated panels above page content, such as Dialog and Popup. |
| `--mp-sys-color-surface-elevated` | `#ffffff / dark: #313132` | Higher-elevation surface tier above raised containers for nested panels and dark-mode depth. |
| `--mp-sys-color-surface-overlay` | `#ffffff / dark: #373739` | Floating menus, Popover, and FloatingPanel surfaces (not backdrops). |
| `--mp-sys-color-surface-muted` | `var(--mp-gray-1) / dark: rgba(255, 255, 255, 0.04)` | Subtle filled containers and default `filled` form controls. |
| `--mp-sys-color-surface-disabled` | `var(--mp-gray-3) / dark: rgba(255, 255, 255, 0.08)` | Background surface for disabled controls and non-interactive regions. |
| `--mp-sys-color-fill-subtle` | `var(--mp-gray-2) / dark: rgba(255, 255, 255, 0.08)` | Subtle neutral fill for light hover states, secondary chips, and soft blocks. |
| `--mp-sys-color-fill-default` | `var(--mp-gray-3) / dark: rgba(255, 255, 255, 0.12)` | Standard neutral fill for tracks, skeleton blocks, and default interactive fills. |
| `--mp-sys-color-fill-strong` | `var(--mp-gray-4) / dark: rgba(255, 255, 255, 0.16)` | Strong neutral fill for high-emphasis neutral badges and avatar placeholders. |
| `--mp-sys-color-surface-tooltip` | `#373739` | Dark compact tooltip surface across both light and dark modes; pair with `content-on-dark`. |
| `--mp-sys-color-scrim` | `rgba(0, 0, 0, 0.6)` | Translucent backdrop behind modals and drawers. |
| `--mp-sys-color-content-primary` | `var(--mp-gray-10) / dark: rgba(255, 255, 255, 0.9)` | Headings, primary body text, and primary icons on ordinary surfaces. |
| `--mp-sys-color-content-secondary` | `var(--mp-gray-8) / dark: rgba(255, 255, 255, 0.7)` | Supporting descriptions, secondary actions, and Divider labels. |
| `--mp-sys-color-content-tertiary` | `var(--mp-gray-6) / dark: rgba(255, 255, 255, 0.5)` | Placeholders and low-emphasis helper copy. |
| `--mp-sys-color-content-decorative` | `var(--mp-gray-4) / dark: rgba(255, 255, 255, 0.3)` | Non-text decorative graphics such as Empty illustrations; never for readable copy. |
| `--mp-sys-color-content-disabled` | `var(--mp-gray-5) / dark: rgba(255, 255, 255, 0.3)` | Disabled text and icons. |
| `--mp-sys-color-content-on-dark` | `var(--mp-color-white)` | High-contrast light foreground on **known dark surfaces**. |
| `--mp-sys-color-content-on-bright` | `var(--mp-color-black)` | Dark foreground on **known bright surfaces**, remaining dark in dark mode. |
| `--mp-sys-color-content-brand` | `var(--mp-sys-color-action-primary)` | Brand-colored text, icons, and matching outlines on neutral surfaces. |
| `--mp-sys-color-content-info` | `var(--mp-sys-color-status-info)` | Info text, icons, and matching outlines on neutral surfaces. |
| `--mp-sys-color-content-success` | `var(--mp-sys-color-status-success)` | Success text, icons, and matching outlines on neutral surfaces. |
| `--mp-sys-color-content-warning` | `var(--mp-sys-color-status-warning)` | Warning text, icons, and matching outlines on neutral surfaces. |
| `--mp-sys-color-content-danger` | `var(--mp-sys-color-status-danger)` | Danger text, icons, and matching outlines on neutral surfaces. |
| `--mp-sys-color-border-subtle` | `var(--mp-gray-2) / dark: rgba(255, 255, 255, 0.08)` | Subtle dividers and low-emphasis boundaries. |
| `--mp-sys-color-border-default` | `var(--mp-gray-3) / dark: rgba(255, 255, 255, 0.12)` | Standard control borders and dividers. |
| `--mp-sys-color-border-emphasis` | `var(--mp-gray-4) / dark: rgba(255, 255, 255, 0.2)` | Emphasized border color for hovered controls and medium-contrast boundaries. |
| `--mp-sys-color-border-strong` | `var(--mp-gray-6) / dark: rgba(255, 255, 255, 0.3)` | Emphasized or interactive control borders. |
| `--mp-sys-color-action-primary` | `var(--mp-primary-6)` | Primary action button fills and primary CTA surfaces. |
| `--mp-sys-color-accent` | `var(--mp-sys-color-action-primary)` | Shared interactive selection, checkbox/radio, slider, focus-ring, and temporal active accent (allows brands like `Themes.firefly` to decouple yellow primary buttons from violet selection accents). |
| `--mp-sys-color-content-accent` | `var(--mp-sys-color-accent)` | Accent-colored foreground text, active tabs/labels, and matching borders on neutral surfaces. |
| `--mp-sys-color-content-on-action` | `var(--mp-sys-color-content-on-dark)` | Contrasting foreground on `action-primary` solid surfaces. |
| `--mp-sys-color-content-on-accent` | `var(--mp-sys-color-content-on-dark)` | Contrasting foreground on `accent` solid surfaces. |
| `--mp-sys-color-status-info` | `var(--mp-info-6)` | Info solid fills and status emphasis. |
| `--mp-sys-color-status-success` | `var(--mp-success-6)` | Success solid fills and status emphasis. |
| `--mp-sys-color-status-warning` | `var(--mp-warning-6)` | Warning solid fills and status emphasis. |
| `--mp-sys-color-status-danger` | `var(--mp-danger-6)` | Danger solid fills and status emphasis. |
| `--mp-sys-color-state-hover` | `var(--mp-sys-color-fill-subtle)` | Neutral hover surface on hover-capable pointers and shared subtle fill step. |
| `--mp-sys-color-state-selected` | `var(--mp-color-primary-light-1)` | Brand-tinted selected item surface. |

### Spacing, Radius, Typography, Motion, Layering & Control Density

| Category | Variables and defaults | Purpose |
| --- | --- | --- |
| Spacing | `--mp-sys-space-1…8`: `2 / 4 / 6 / 8 / 12 / 16 / 20 / 24px` | Shared padding, gap, and layout rhythm. |
| Radius | `--mp-sys-radius-sm / md / lg / pill`: `2 / 4 / 8 / 999px` | Standard control, panel, and pill corner radii. |
| Font family | `--mp-sys-font-family`: `initial` | Global font hook; falls back to the host font stack when unset. Load custom webfont files in the application. |
| Font size | `--mp-sys-font-size-xs / sm / md / lg / xl`: `12 / 13 / 14 / 16 / 18px` | Reusable text scale across components. |
| Font weight | `--mp-sys-font-weight-regular / medium / semibold`: `400 / 500 / 600` | Regular, medium, and semibold weights. |
| Motion | `--mp-sys-motion-duration-fast / standard / slow`: `120 / 180 / 240ms`<br>`--mp-sys-motion-easing-standard`: `cubic-bezier(0.4, 0, 0.2, 1)` | Baseline interaction timing; non-essential transitions and decorative loops are suppressed under `prefers-reduced-motion: reduce`. |
| Layering | `--mp-sys-layer-behind / base / raised`: `-1 / 0 / 1`<br>`--mp-sys-layer-popup`: `2000`<br>`--mp-sys-layer-modal`: `2000` | Relative stacking order and popup/modal z-index layers. |
| Border & shadow | `--mp-sys-border-width`: `1px`<br>`--mp-sys-shadow-sm / md / lg`: three elevation shadow steps<br>`--mp-sys-backdrop-filter-popup`: `none` | Shared border width, card/popup elevation shadows, and optional popup backdrop filter. |
| Focus ring | `--mp-sys-focus-ring-width / offset`: `2px / 2px`<br>`--mp-sys-focus-ring-color`: `color-mix(in srgb, var(--mp-sys-color-accent) 45%, transparent)` | Keyboard `:focus-visible` ring thickness, offset, and color. |
| Control height | `--mp-sys-control-height-xs / sm / md / lg / xl`: `44 / 48 / 52 / 56 / 60px`<br>`--mp-sys-control-touch-target`: `44px` | Touch-friendly mobile control heights and minimum tap target size. |

### Shared Component Archetypes

In addition to raw scales and color roles, the System layer defines **shared anatomical archetype tokens** consumed across both public components and internal shared sub-panels (such as multi-select selected-option sheets, field presentation popups, and temporal picker panels).

Override a single archetype token on `<mp-theme-provider>` to restyle an entire structural family globally without repeating overrides on every component:

| Variable | Default mapping | Linked surfaces & purpose |
| --- | --- | --- |
| `--mp-sys-control-border-radius` | `var(--mp-sys-radius-md)` | Base corner radius for form controls, field triggers, and selection tags. |
| `--mp-sys-control-border-width` | `var(--mp-sys-border-width)` | Default border thickness for form controls and triggers. |
| `--mp-sys-popup-border-radius` | `var(--mp-sys-radius-md)` | Shared corner radius for floating popups, dropdowns, selected-options sheets, and field presentation panels. |
| `--mp-sys-popup-border-color` | `var(--mp-sys-color-border-subtle)` | Shared border color for floating popups and internal presentation panels. |
| `--mp-sys-popup-border-width` | `var(--mp-sys-border-width)` | Shared border width for popup panels. |
| `--mp-sys-popup-shadow` | `var(--mp-sys-shadow-md)` | Shared box-shadow for floating popups and dropdown panels. |
| `--mp-sys-option-border-radius` | `var(--mp-sys-radius-sm)` | Shared corner radius for menu/select options, selected-option rows, and temporal cells. |
| `--mp-sys-option-background-color-hover` | `var(--mp-sys-color-state-hover)` | Shared hover background for selectable rows and option items. |
| `--mp-sys-option-background-color-selected` | `var(--mp-sys-color-state-selected)` | Shared selected fill for active options, selected rows, and summary chips. |
| `--mp-sys-surface-card-border-radius` | `var(--mp-sys-radius-md)` | Shared corner radius for Card and card-like containers. |
| `--mp-sys-surface-card-border-color` | `var(--mp-sys-color-border-default)` | Default border color for card containers. |
| `--mp-sys-surface-card-border-width` | `var(--mp-sys-border-width)` | Default border width for card containers. |
| `--mp-sys-surface-card-shadow` | `none` | Default shadow for card containers. |

### Corner Radius, `shape` Props & Theme Layering

Control corner radii follow three orthogonal layers—themes own global defaults, `shape` owns local geometry, and `variant` owns surface hierarchy:

| Layer | Entry point | Responsibility & when to use |
| --- | --- | --- |
| Theme default radius | `--mp-sys-radius-sm / md / lg / pill` and `--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius` | Defines brand and platform default corner scales (for example mobile `Search` defaults to `sys-radius-pill`, and `Themes.firefly` defaults buttons to pill corners) without touching application templates. |
| Local geometric override | Component `shape` prop (`'default' \| 'rounded' \| 'pill' \| 'circle'` on `Button`; `'default' \| 'rounded' \| 'pill'` on `ButtonGroup`, `Tag`, and `Search`) | `'default'` inherits the active theme's component radius token; explicit `'rounded'`, `'pill'`, or `'circle'` provides bidirectional local overrides (including opting back into `shape="rounded"` inside `Themes.firefly`). |
| Surface hierarchy | Component `variant` prop (`default`, `standard`, `outline`, `tonal`, `text`, etc.) | Controls fill, border, and foreground emphasis independently of outer corner roundness. |

## Component Token Naming & Lookup

Public customizable variables for each component are documented in the **`CSS Variables`** section at the bottom of that component's page (excluding `--mp-internal-*` and private `_components/*` tokens; each variable applies only in its matching `size`, `variant`, `status`, and interaction state).

Public component tokens follow the segment order `component → part → variant/status/size → state → CSS property`:

```text
--mp-{component}-{part?}-{variant/status/size?}-{state?}-{property}
```

| Dimension | When used | Example |
| --- | --- | --- |
| `part` | Independently customizable sub-elements | `--mp-dialog-title-text-color`, `--mp-card-close-button-background-color` |
| `variant` | Mutually exclusive visual styles (`outline`, `filled`, `standard`, `tonal`) | `--mp-field-variant-filled-background-color` |
| `status` | Semantic status branches (`primary`, `info`, `success`, `warning`, `danger`) | `--mp-dialog-status-danger-color` |
| `size` | Size scale overrides (`xs`, `sm`, `md`, `lg`, `xl`) | `--mp-card-size-sm-title-font-size` |
| `state` | Interaction or availability state (`hover`, `focus-visible`, `active`, `disabled`, `selected`, `error`) | `--mp-field-variant-filled-background-color-hover` |
| `property` | Target CSS responsibility | `background`, `border-color`, `text-color`, `padding` |

State precedence rules:

- **Disabled and readonly win over interaction**: `disabled` overrides `error`, `selected`, `focus`, and `hover`, suppressing press and hover highlights.
- **Filled field progression**: `filled` controls progress from default `fill-1` → hover `fill-2` → focus `fill-3`, with focus winning when hovered and focused simultaneously.
- **Focus vs. keyboard focus**: `focus` represents active input/container focus, whereas `focus-visible` targets keyboard-visible focus rings.

## Scoping, Local Themes & Teleported Popups

Keep two CSS and DOM rules in mind when scoping overrides:

1. **Aliases resolve where declared**: CSS `var()` references resolve on the **declaring element** before inheriting to descendants. Because default component aliases are declared on `:root` (for example `--mp-popup-content-background-color: var(--mp-sys-color-surface-raised)`), overriding `--mp-sys-color-surface-raised` alone on a plain child container does not recompute `:root` component aliases.
2. **Teleport follows actual DOM ancestors**: Popup, Dialog, Picker, Tooltip, and FloatingPanel mount to `body` by default, so native CSS cascade follows the **mounted destination DOM tree** rather than the Vue template call site.

| Scenario | Recommended approach |
| --- | --- |
| Switch global brand or light/dark theme | Wrap the application root in `<mp-theme-provider>` and update `theme` reactively. |
| Scoped light/dark or brand subtree | Nest `<mp-theme-provider theme="dark">`; explicit `theme` boundaries re-declare System and loaded Component aliases within that subtree. |
| Override specific component variables locally | Pass `style-vars` to `<mp-theme-provider>` or override the **public Component Token** on a real DOM ancestor. |
| Drive local components from a local System override | Use `<mp-theme-provider>` with an explicit `theme`, or re-declare the dependent Component Token on the same local host. |
| Style popups teleported to `body` | Declarative library popups inherit their owning `ThemeProvider` via Vue context; for plain CSS class overrides, mount into a custom `popup-container` host or pass variables via component style props. |
| Style panel content and backdrop separately | Panels and backdrops are sibling nodes, so panel `style` variables do not inherit to the backdrop; place shared variables on their common host or pass backdrop tokens via `overlay-style`. |
| Mount into a same-origin `iframe` element | When passing an `HTMLElement` from another document to `popup-container`, load Maple styles and theme variables inside that target document. |

```css
/* Customize paired Popup background and foreground on a shared portal host */
.portal-host {
  --mp-popup-content-background-color: #182230;
  --mp-popup-content-text-color: #f8f9fc;
}
```
