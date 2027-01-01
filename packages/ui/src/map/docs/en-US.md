# Map

Multi-vendor map picker components powered by `@sparknest/map-core`, supporting AMap, QQMap (2D), QQMap GL (WebGL `TMap`), Google Maps, and Baidu MapGL. Zero embedded secrets and zero hardcoded endpoints—keys, search loaders, and reverse geocoders are explicitly injected via `setPropsDefaults` or instance props.

## Basic Examples

### Local Debug SDK Key Configuration

Reads `.env.development.local` first, falls back to `localStorage`, and automatically syncs the configured vendor and key to all demos on this page via `Map.setPropsDefaults` (falling back to keyless local mode when unconfigured). Note: 2D `qqmap` works with a standard JSAPI key, whereas `qqmapgl`'s built-in `TMap.service` requires enabling "WebServiceAPI (Domain Whitelist)" for the key in Tencent LBS Console or passing custom `search` / `geocoder` functions.

```demo
../example/demos/sdk-config.en-US.vue
```

### Basic Usage

Runs in local picker mode without an SDK key. Clicking buttons replaces the controlled location object immutably.

```demo
../example/demos/basic.en-US.vue
```

### Sheet Picker & Async Search

Mobile `MapSelect` defaults to the borderless `FieldReference` row trigger (`editMode="direct"` switches to a bordered `FieldDecorator` trigger) and opens a standard bottom `Popup` + `EditorPanel` sheet picker with draft isolation; when no location is selected, the center POI bubble shows "Please select" and the confirm button stays disabled until a location is picked; when `clearable` is enabled and a value or draft exists, a Clear button is shown in the sheet footer; provide `(query, { signal })` search loaders and reverse geocoders for async search, request cancellation, and coordinate backfill.

```demo
../example/demos/picker.en-US.vue
```

## Content & Presentation

### Native SDK Overlays

Once the map reaches `ready`, call `@sparknest/map-core` v1.3 handle methods (`addMarker`, `addMarkerLayer`, `addPolyline`, `addPolygon`, `addCircle`, `addInfoWindow`) directly on `getMap()` with plain coordinate tuples (zero `new LngLat()` wrappers), and call `.remove()` to clean up on unmount.

```demo
../example/demos/overlays.en-US.vue
```

## Data & Options

### Field Names & Scope Mapping

Map the 9 standard POI keys (including `province`) to custom business field names with `fieldNames`, and limit synchronized fields via `fields` while preserving unrelated fields on your object.

```demo
../example/demos/field-alias.en-US.vue
```

## Appearance & States

### Form States & Read Mode

`MapSelect` shares the standard form field contract with `PeopleSelect`: `outline` / `filled` / `standard` variants, `disabled`, `readOnly`, `readPretty`, `emptyValue`, `emptyText`, and custom `#read` slot.

```demo
../example/demos/form-states.en-US.vue
```

### Edit Mode Switching

Dynamically toggle `MapSelect`'s `editMode` (`direct` / `popup`) and read-pretty presentation alongside inline `Map` editable / `readOnly` / `disabled` states and the `showEditButton` address fine-tuning toggle.

```demo
../example/demos/edit-mode.en-US.vue
```

## Global Defaults & Local Overrides

Configure the vendor, key, and proxy host globally via `Map.setPropsDefaults` in your app entry; individual instances can override any prop locally:

```ts
import { Map, MapSelect } from '@maple-design/ui-vue'

Map.setPropsDefaults({
  vendor: 'amap',
  apiKey: import.meta.env.VITE_MAP_KEY,
  serviceHost: import.meta.env.VITE_AMAP_SERVICE_HOST,
})

// MapSelect inherits Map.setPropsDefaults for omitted engine props
MapSelect.setPropsDefaults({
  clearable: true,
})
```

## API

Import `Map`, `MapSelect`, and `createAdcodeResolver` from `@maple-design/ui-vue` or `@maple-design/ui-vue/map`.

### Map Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `model-value` (`v-model`) | `MapValue \| null` | `undefined` | Controlled location object; never mutated in place. |
| `default-value` | `MapValue \| null` | `undefined` | Uncontrolled initial location read once on mount. |
| `vendor` | `MapProps['vendor']` | `'amap'` | Map vendor: `'amap' \| 'qqmap' \| 'qqmapgl' \| 'google' \| 'bmapgl'` (`qqmap` is lightweight 2D; `qqmapgl` is WebGL `TMap` whose built-in `TMap.service` requires enabling "WebServiceAPI (Domain Whitelist)" in Tencent LBS Console or custom `search` / `geocoder` functions). |
| `api-key` | `string` | `undefined` | Vendor JSAPI key; runs in local picker mode when omitted. |
| `security-js-code` | `string` | `undefined` | AMap JSAPI development security code (prefer `serviceHost` Nginx proxy in production). |
| `service-host` | `string` | `undefined` | AMap-recommended `serviceHost` Nginx proxy URL to avoid exposing `securityJsCode` in the browser. |
| `map-id` | `string` | `'DEMO_MAP_ID'` | Google Maps `mapId` for `AdvancedMarkerElement` (defaults to `'DEMO_MAP_ID'`). |
| `sdk-url` | `string` | `undefined` | Custom vendor SDK script URL. |
| `plugins` | `string[]` | `undefined` | Additional SDK plugins / `libraries` merged additively with built-in defaults (`amap` / `qqmap` / `qqmapgl` / `google`; compared by value signature so inline arrays do not recreate the map). |
| `language` | `string` | `undefined` | SDK language setting (e.g. `'zh-CN'`, `'en-US'`). |
| `region` | `string` | `undefined` | SDK region bias (e.g. `'CN'`, `'US'`). |
| `coordinate-type` | `MapProps['coordinateType']` | Vendor default | External coordinate system: `'wgs84' \| 'gcj02' \| 'bd09'` (`google` defaults to `'wgs84'`, others to `'gcj02'`). |
| `adcode-resolver` | `AdcodeResolver` | `undefined` | 6-digit China division adcode fallback resolver (use `createAdcodeResolver(regionTree)` or `@sparknest/area-data`). |
| `locator` | `Locator` | Browser Geolocation | Pluggable geolocation adapter for WeChat JS-SDK, MiniProgram WebView, or hybrid App bridges (raw position may include `coordinateType`). |
| `loader` | `MapLoaderOptions` | `undefined` | SDK loader timeout, polling, retry, and CSP `nonce` options (compared by value signature so inline objects do not recreate the map). |
| `provider` | `MapProvider` | `undefined` | Custom `@sparknest/map-core` v1.3 `MapProvider` driver for third-party engines (e.g. MapLibre / Leaflet), SSR, or test doubles. |
| `search` | `MapProps['search']` | `undefined` | `(query, { signal, center })` async place search loader; falls back to vendor JSAPI search when omitted. |
| `geocoder` | `MapProps['geocoder']` | `undefined` | `(longitude, latitude, { signal })` async reverse geocoder; falls back to vendor JSAPI geocoder when omitted. |
| `search-delay` | `number` | `300` | Debounce delay in milliseconds for search input. |
| `fields` | `readonly MapPoiKey[]` | All 9 keys | Subset of POI fields read and committed by the component. |
| `field-names` | `MapFieldNames` | Identity | Maps standard POI keys to business object property names. |
| `center` | `[number, number]` | `undefined` | Map viewport center `[lng, lat]` (used as initial center when value has no coordinates, and pans viewport when updated). |
| `zoom` | `number` | `15` | Map viewport zoom level (defaults to `15` and syncs when updated). |
| `searchable` | `boolean` | `true` | Shows the built-in search input (supports direct `"lng,lat"` entry). |
| `show-name` | `boolean` | `true` | Shows the POI name inside the floating dark capsule card. |
| `controls` | `boolean \| ControlsPluginOptions` | `true` | `@sparknest/map-core/controls` Glass Pill controls configuration (enables bottom-right `locate` + `zoom` by default, with optional `scale` and `fullscreen`; bridges neutral `--sparknest-map-control-*` variables to `--mp-sys-*` inside `&__viewport`; pass `false` to hide all controls). |
| `show-edit-button` | `boolean` | `false` | Shows the address fine-tuning edit button. |
| `show-tips` | `boolean` | `true` | Shows the top map guidance tip bar. |
| `disabled` | `boolean` | `undefined` | Disables interaction; inherits `FormItem` / `Form` when omitted. |
| `read-only` | `boolean` | `undefined` | Read-only state; inherits `FormItem` / `Form` when omitted. |
| `popup-container` | `PopupContainer` | `undefined` | Mount container for the address edit popover. |

### Map Events

| Event | Signature | Description |
| --- | --- | --- |
| `update:modelValue` | `(value: MapValue \| null)` | Controlled value sync event. |
| `change` | `(scopedValue: MapValue \| null, fullValue: MapValue)` | Fires when the committed location changes. |
| `init` | `(initialValue: MapValue, completedValue: MapValue)` | Fires after initialization and initial field backfill complete. |
| `status-change` | `(status: MapStatus)` | Fires when engine phase changes (`idle` / `loading` / `ready` / `error`). |
| `search` | `(query: string)` | Fires when search input changes. |
| `load-error` | `(error: unknown, source: MapLoadErrorSource)` | Fires when SDK loading, search, geocoding, or geolocation fails. |
| `click` | `(payload: { lng: number; lat: number })` | Fires when the map canvas is clicked. |
| `move-end` | `(payload: { lng: number; lat: number })` | Fires when map panning finishes. |
| `zoom-end` | `(payload: { zoom: number })` | Fires when map zooming finishes. |
| `tiles-loaded` | `()` | Fires when map tiles finish loading. |
| `locate` | `(payload: LocateResult)` | Fires after geolocation succeeds, centers the map, and runs reverse-geocoding backfill. |
| `locate-error` | `(error: MapError)` | Fires when geolocation fails (standardized `MapError` codes: `LOCATE_PERMISSION_DENIED` / `LOCATE_UNAVAILABLE` / `LOCATE_TIMEOUT` / `LOCATE_UNSUPPORTED`). |
| `fullscreen-change` | `(payload: MapFullscreenChangeEvent)` | Fires when the map fullscreen control state changes. |

### Map Methods

| Method | Return | Description |
| --- | --- | --- |
| `getMap()` | `CoreMapInstance \| undefined` | Returns the underlying `@sparknest/map-core` v1.3 `MapInstance` (`addMarker` / `addMarkerLayer` / `addPolyline` / `addPolygon` / `addCircle` / `addInfoWindow` / `setCamera` / `fitBounds` / `search` / `resolvePoiDetail` / `reverseGeocode` / `locate` / `use` / `getNativeInstance`, etc.). |
| `retry()` | `Promise<void>` | Retries SDK initialization after failure. |
| `locate()` | `Promise<void>` | Triggers geolocation via the pluggable `locator` or browser Geolocation. |

### MapSelect Props

Inherits `Map` data, viewport (`center` / `zoom`), and engine props (omitted props automatically inherit `Map.setPropsDefaults`) and adds standard form field props:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `ComponentSize` | `'md'` | Control size (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`), inherits form when omitted. |
| `variant` | `FieldDecoratorVariant` | `'outline'` | Visual variant (`'outline' \| 'filled' \| 'standard'`), inherits `InputGroup` when omitted. |
| `status` | `SemanticStatus` | `undefined` | Semantic status, inherits `FormItem` / `Form` when omitted. |
| `placeholder` | `string` | `undefined` | Trigger placeholder text. |
| `clearable` | `boolean` | `false` | Allows clearing the selected location. |
| `empty-value` | `MapValue \| null \| (() => MapValue \| null)` | `undefined` | Value emitted on clear; defaults to clearing `fields` to `undefined` and accepts `null`. |
| `empty-values` | `readonly unknown[]` | `undefined` | Values considered empty; takes precedence over `FormItem` / `Form`. |
| `empty-text` | `string` | `undefined` | Placeholder text in `readPretty` mode when empty (falls back to `'-'`). |
| `read-pretty` | `boolean` | `undefined` | Pure read presentation; inherits form when omitted. |
| `edit-mode` | `'direct' \| 'popup'` | `'popup'` | Edit trigger mode; inherits form when omitted (`popup` renders a borderless reference row with chevron, while `direct` renders a bordered field trigger). |
| `loading` | `boolean` | `false` | Field loading state. |
| `loading-mode` | `'default' \| 'line'` | `'default'` | Field loading indicator style. |
| `before-commit` | `CommitGuard<MapValue \| null>` | `undefined` | Sync/async guard invoked before confirming sheet selection. |
| `open` (`v-model:open`) | `boolean` | `undefined` | Controlled bottom sheet picker visibility. |
| `default-open` | `boolean` | `false` | Uncontrolled initial bottom sheet picker visibility. |
| `popup-container` | `PopupContainer` | `undefined` | Mount container for the bottom sheet picker (takes precedence over `popupProps.popupContainer`). |
| `map-style` | `CSSProperties` | `{ height: '56vh' }` | Inline styles applied to the inner map container. |
| `popup-props` | `MapSelectPopupProps` | `undefined` | Additional props passed through to the internal `Popup` drawer (e.g. `{ round: true, closeOnClickOverlay: false }`); lifecycle props (`open`, `update:open`, etc.) are owned by `MapSelect`. |
| `name` | `string` | `undefined` | Native hidden input `name`. |

### MapSelect Events

Inherits all `Map Events` and adds:

| Event | Signature | Description |
| --- | --- | --- |
| `update:open` | `(open: boolean)` | Controlled bottom sheet visibility sync event. |
| `open-change` | `(open: boolean)` | Fires when the bottom sheet picker opens or closes. |
| `clear` | `()` | Fires when the clear action is triggered. |
| `focus` / `blur` | `(event: FocusEvent)` | Fires when the field trigger gains or loses focus. |

### MapSelect Slots

| Slot | Signature | Description |
| --- | --- | --- |
| `read` | `(scope: MapSelectReadSlotProps)` | Custom read renderer in `readPretty` mode. |
| `prefix` / `suffix` | — | Trigger prefix and suffix content. |
| `clear-icon` / `loading-icon` | — | Custom clear and loading icons. |

### MapSelect Methods

| Method | Return | Description |
| --- | --- | --- |
| `focus()` / `blur()` | `void` | Focuses or blurs the trigger. |
| `open()` / `close()` | `void` | Opens or closes the bottom sheet picker. |

## Types

### MapPoiKey & MapValue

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
