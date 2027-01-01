import {
  createAdcodeResolver,
  Map,
  MapSelect,
  type MapEmits,
  type MapProps,
  type MapSelectEmits,
  type MapSelectInstance,
  type MapSelectProps,
  type MapSelectReadSlotProps,
  type MapSelectSlots,
  type MapValue,
} from '@maple-design/ui-vue'
import type { MapSelectProps as EntryProps, MapPoiKey as SubPoiKey } from '@maple-design/ui-vue/map'

type MapGeocoderFn = NonNullable<MapProps['geocoder']>
type MapSearchFn = NonNullable<MapProps['search']>
type MapVendorProp = NonNullable<MapProps['vendor']>
type MapCoordProp = NonNullable<MapProps['coordinateType']>
type MapAdcodeResolverProp = NonNullable<MapProps['adcodeResolver']>

const geocoder: MapGeocoderFn = async (longitude, latitude, { signal }) => {
  void signal
  return { address: `${longitude},${latitude}`, province: 'Beijing' }
}

const search: MapSearchFn = async (query, { signal }) => {
  void signal
  return [{ name: query, address: query, longitude: 116.4, latitude: 39.9 }]
}

const root: MapSelectProps = {
  modelValue: { longitude: 116.4, latitude: 39.9, province: 'Beijing' },
  vendor: 'amap',
  apiKey: 'demo-key',
  clearable: true,
  disabled: false,
  readPretty: false,
  emptyText: '-',
  mapStyle: { height: '360px' },
  popupProps: { round: false },
  geocoder,
  search,
  center: [116.397428, 39.90923],
  zoom: 16,
  defaultValue: { longitude: 0, latitude: 0 },
}

Map.setPropsDefaults({ vendor: 'amap', apiKey: 'demo-key' })
MapSelect.setPropsDefaults({ vendor: 'amap', showName: true })

const adcodeResolver: MapAdcodeResolverProp = createAdcodeResolver([
  { value: '110000', label: '北京市', children: [{ value: '110108', label: '海淀区' }] },
])

const entry: EntryProps = root
const map: MapProps = {
  modelValue: { longitude: 116.4, latitude: 39.9 },
  vendor: 'google' satisfies MapVendorProp,
  apiKey: 'demo-key',
  coordinateType: 'wgs84' satisfies MapCoordProp,
  language: 'en-US',
  region: 'US',
  adcodeResolver,
  fields: ['longitude', 'latitude', 'address', 'province'] satisfies SubPoiKey[],
  fieldNames: { longitude: 'lng', latitude: 'lat' },
  controls: { locate: true, zoom: true, fullscreen: true },
  showEditButton: true,
  showTips: false,
  geocoder,
}

// @ts-expect-error Legacy showLocateButton prop has been replaced by controls.
const legacyShowLocateButton: MapProps = { showLocateButton: true }
// @ts-expect-error Legacy contextLoader prop has been replaced by provider.
const legacyContextLoader: MapProps = { contextLoader: async () => ({}) }

// @ts-expect-error coordinateType only accepts 'wgs84' | 'gcj02' | 'bd09'.
const invalidCrs: MapProps = { coordinateType: 'epsg3857' }
// @ts-expect-error Legacy mapKey prop has been renamed to apiKey.
const legacyMapKey: MapProps = { mapKey: 'old' }
// @ts-expect-error Legacy dialogWidth prop has been replaced by popupProps.
const legacyDialogWidth: MapSelectProps = { dialogWidth: '900px' }
// @ts-expect-error Legacy isLabel prop has been replaced by readPretty.
const legacyIsLabel: MapSelectProps = { isLabel: true }
// @ts-expect-error Redundant defaultCenter has been removed; use center.
const legacyDefaultCenter: MapProps = { defaultCenter: [116.4, 39.9] }
// @ts-expect-error Redundant defaultZoom has been removed; use zoom.
const legacyDefaultZoom: MapProps = { defaultZoom: 14 }

export function controlPicker(picker: MapSelectInstance) {
  picker.focus()
  picker.open()
  picker.close()
  picker.blur()
}

const readScope: MapSelectReadSlotProps = {
  value: { longitude: 116.4, latitude: 39.9, address: 'Beijing' },
  text: 'Beijing',
  address: 'Beijing',
  name: 'HQ',
  coordinates: [116.4, 39.9],
}
const slots: MapSelectSlots = {
  read: (scope) => scope.text,
}

// @ts-expect-error Legacy transport prop is not part of MapProps.
const legacyTransport: MapProps = { fetch: { get: async () => ({}) } }
// @ts-expect-error URL config objects are rejected; pass a MapGeocoderFn function.
const endpointGeocoder: MapProps = { geocoder: { endpoint: '/api/gis/rgeo' } }
// @ts-expect-error Coordinates passed to the geocoder handler are numbers.
const invalidGeocoder: MapGeocoderFn = (longitude: boolean) => ({ address: String(longitude) })

const mapError: MapEmits['load-error'] = [new Error('sdk'), 'sdk']
const selectError: MapSelectEmits['load-error'] = [new Error('geocoder'), 'geocoder']
// @ts-expect-error load-error source must be a valid MapLoadErrorSource
const invalidSource: MapEmits['load-error'] = [new Error('x'), 'unknown']

const value: MapValue = { longitude: 116.4, latitude: 39.9, province: 'Beijing' }
void [
  entry,
  map,
  invalidCrs,
  legacyMapKey,
  legacyDialogWidth,
  legacyIsLabel,
  legacyDefaultCenter,
  legacyDefaultZoom,
  readScope,
  slots,
  legacyTransport,
  endpointGeocoder,
  invalidGeocoder,
  mapError,
  selectError,
  invalidSource,
  value,
]
