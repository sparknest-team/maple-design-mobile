# Map

Multi-vendor map picker components powered by `@sparknest/map-core`, supporting AMap, QQMap (2D), QQMap GL (WebGL `TMap`), Google Maps, and Baidu MapGL. Zero embedded secrets and zero hardcoded endpoints—keys, search loaders, and reverse geocoders are explicitly injected via `setPropsDefaults` or instance props.

## Global Defaults & Local Overrides

```ts
import {
  Map,
  MapSelect,
  createAdcodeResolver,
  type MapProps,
  type MapInstance,
  type MapExpose,
  type MapEmits,
  type MapSelectProps,
  type MapSelectInstance,
  type MapSelectExpose,
  type MapSelectEmits,
  type MapSelectSlots,
  type MapSelectReadSlotProps,
  type MapSelectPopupProps,
  type MapPoiKey,
  type MapFieldNames,
  type MapValue,
  type MapSuggestion,
  type MapStatus,
  type MapPhase,
  type MapLoadErrorSource,
} from '@maple-design/ui-vue'

// Access single-prop callback/union types via indexed access (e.g. MapProps['vendor'] / MapProps['geocoder'] / MapProps['search'])
// Import underlying engine types (MapProvider / ControlsPluginOptions / LocateResult / MapError, etc.) directly from @sparknest/map-core (or /controls)

type MapPoiKey =
  | 'longitude'
  | 'latitude'
  | 'address'
  | 'name'
  | 'province'
  | 'city'
  | 'adcode'
  | 'countryCode'
  | 'country'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-map-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-map-canvas-background-color` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-map-glass-backdrop-filter` | `saturate(180%) blur(14px)` | `backdrop-filter` |
| `--mp-map-glass-background-color` | `color-mix(in srgb, var(--mp-sys-color-surface-overlay) 88%, transparent)` | `background-color` |
| `--mp-map-glass-border-color` | `color-mix(in srgb, var(--mp-sys-color-border-default) 80%, transparent)` | `border-color` |
| `--mp-map-glass-shadow` | `var(--mp-sys-shadow-md)` | `box-shadow` |
| `--mp-map-min-height` | `280px` | `min-height` |
| `--mp-map-poi-address-color` | `color-mix(in srgb, var(--mp-sys-color-content-on-dark) 66%, transparent)` | `color` |
| `--mp-map-poi-address-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-map-poi-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background-color` |
| `--mp-map-poi-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-map-poi-edit-color` | `color-mix(in srgb, var(--mp-sys-color-content-on-dark) 68%, transparent)` | `color` |
| `--mp-map-poi-max-width` | `320px` | `max-width` |
| `--mp-map-poi-name-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-map-poi-name-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-map-poi-name-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-map-poi-padding-horizontal` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-map-poi-padding-vertical` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-map-poi-shadow` | `var(--mp-sys-shadow-lg)` | `box-shadow` |
| `--mp-map-poi-translate-y` | `-12px` | `transform` |
| `--mp-map-position-dot-color` | `var(--mp-sys-color-surface-tooltip)` | `color` |
| `--mp-map-position-dot-size` | `10px` | `width`, `height` |
| `--mp-map-search-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-map-search-box-padding-horizontal` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-map-search-box-padding-vertical` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-map-search-empty-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-map-search-empty-padding` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-map-search-item-address-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-map-search-item-address-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-map-search-item-background-color-hover` | `var(--mp-sys-option-background-color-hover)` | `background-color` |
| `--mp-map-search-item-background-color-selected` | `var(--mp-sys-option-background-color-selected)` | `background-color` |
| `--mp-map-search-item-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-map-search-item-name-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-map-search-item-name-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-map-search-item-padding-horizontal` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-map-search-item-padding-vertical` | `var(--mp-sys-space-3)` | `padding` |
| `--mp-map-search-margin` | `var(--mp-sys-space-4)` | `margin` |
| `--mp-map-search-width` | `calc(100% - 2 * var(--mp-sys-space-4))` | `width` |
| `--mp-map-sheet-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-map-sheet-header-padding-horizontal` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-map-sheet-header-padding-vertical` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-map-tips-background-color` | `color-mix(in srgb, var(--mp-sys-color-surface-overlay) 82%, transparent)` | `background-color` |
| `--mp-map-tips-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-map-tips-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-map-tips-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-map-tips-padding-horizontal` | `var(--mp-sys-space-5)` | `padding` |
| `--mp-map-tips-padding-vertical` | `var(--mp-sys-space-2)` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-map-search-width: 320px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. The controls plugin bridges neutral `--sparknest-map-control-*` variables to `--mp-sys-*` inside `&__viewport`; override `--sparknest-map-control-*` to customize controls independently. Internal variables are not public APIs.

<!-- component-css-variables:end -->
