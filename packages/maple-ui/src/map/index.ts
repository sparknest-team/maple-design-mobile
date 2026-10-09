import { _MapSelect, MapSelect } from './map-select'

export { MapSelect, _MapSelect }
export type MapSelectInstance = InstanceType<typeof _MapSelect>
export { mapSelectProps } from './props'
export type { PoiKey, MapVendor, MapSearchConfig, MapGeocoderConfig } from './props'
export { DEFAULT_POI_SCOPE, DEFAULT_POI_ALIAS, dataToScope, realTransformAlias, setValueWithAlias } from './value-model'
export { useMap, useMapStatus, useMapEventBridge, useMapContext } from './composables'
export const _MapSelectComponent = _MapSelect
export default MapSelect
