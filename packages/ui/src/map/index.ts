import { withInstall, type ComponentWithInstall } from '../utils/components'
import { mapRuntimeDefaults, mapSelectRuntimeDefaults, updateMapRuntimeDefaults } from './composables/defaults'
import _Map from './map'
import _MapSelect from './map-select'
import { mapProps, mapSelectProps } from './props'

const MapSelect: ComponentWithInstall<typeof _MapSelect> = withInstall(_MapSelect)

const Map: ComponentWithInstall<
  typeof _Map & {
    Select: typeof MapSelect
  }
> = withInstall(
  _Map,
  Object.assign(_Map, {
    Select: MapSelect,
  }),
  {
    components: [_Map, MapSelect],
  },
)

const baseMapSetPropsDefaults = Map.setPropsDefaults.bind(Map)
Map.setPropsDefaults = (defaults: Record<string, any>) => {
  baseMapSetPropsDefaults(defaults)
  updateMapRuntimeDefaults(mapRuntimeDefaults, defaults, mapProps)
}

const baseMapSelectSetPropsDefaults = MapSelect.setPropsDefaults.bind(MapSelect)
MapSelect.setPropsDefaults = (defaults: Record<string, any>) => {
  baseMapSelectSetPropsDefaults(defaults)
  updateMapRuntimeDefaults(mapSelectRuntimeDefaults, defaults, mapSelectProps)
}

export type MapInstance = InstanceType<typeof _Map> & import('./types').MapExpose
export type MapSelectInstance = InstanceType<typeof _MapSelect> & import('./types').MapSelectExpose

export type { MapFieldNames, MapPoiKey, MapProps, MapSelectPopupProps, MapSelectProps } from './props'
export type { MapEmits, MapSelectEmits } from './emits'
export type {
  MapExpose,
  MapLoadErrorSource,
  MapPhase,
  MapSelectExpose,
  MapSelectReadSlotProps,
  MapSelectSlots,
  MapStatus,
  MapSuggestion,
  MapValue,
} from './types'

export { mapProps, mapSelectProps }
export { Map, MapSelect }
export { createAdcodeResolver } from '@sparknest/map-core'

export const _MapComponent: typeof Map = Map
export const _MapSelectComponent: typeof MapSelect = MapSelect

export default Map
