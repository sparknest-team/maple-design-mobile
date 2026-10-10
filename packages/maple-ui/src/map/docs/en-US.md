# MapSelect

Mobile map picker: BottomSheet + search suggestions + reverse geocoding + field alias mapping. Powered by `@nexivo/map-core`.

## Examples

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| v-model | Selected location info | `Object` | - |
| vendor | Map vendor | `'amap'\|'qqmap'\|'google'\|'bmapgl'` | `'amap'` |
| map-key | Vendor JSAPI key | `string` | built-in |
| security-js-code | AMap security code | `string` | - |
| search | Search config | `MapSearchConfig` | - |
| geocoder | Geocoder config | `MapGeocoderConfig` | - |
| value-key-alias | Field alias mapping | `Object` | identity |
| value-key-scope | Fields to sync | `PoiKey[]` | all 9 fields |
| default-value | Default center | `Object` | - |
| disabled | Disabled | `boolean` | `false` |
| clearable | Clearable | `boolean` | `false` |
| map-style | Map style in sheet | `object` | `{ height: '60vh' }` |

### Events

| Event | Description | Params |
| --- | --- | --- |
| change | Address changed | `(value, innerValue)` |
| init | Map initialized | `(value, fixedValue)` |
| geocoding | Reverse geocoding started | - |
| geocoded | Reverse geocoding finished | - |
| clear | Cleared | - |
