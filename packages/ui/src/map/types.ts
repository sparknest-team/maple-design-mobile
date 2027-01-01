import type { VNodeChild } from 'vue'
import type {
  AdcodeResolveContext,
  AdcodeResolver,
  BuiltinVendorId,
  CameraOptions,
  CameraState,
  CoordinateSystem,
  MapInstance as CoreMapInstance,
  GeocodeOptions,
  GeocoderConfig,
  GeocodeResult,
  LocateResult,
  Locator,
  MapCapabilities,
  MapClickEvent,
  MapError,
  MapErrorCode,
  MapFullscreenChangeEvent,
  MapLoaderOptions,
  MapPlugin,
  MapProvider,
  MapRegionFieldNames,
  MapRegionOption,
  PoiItem,
  SdkState,
  SdkStatus,
  SearchOptions,
  SearchResponse,
  VendorId,
} from '@sparknest/map-core'
import type { ControlsPluginOptions } from '@sparknest/map-core/controls'
import type { SelectSlots } from '../select/types'

export type {
  AdcodeResolveContext,
  AdcodeResolver,
  BuiltinVendorId,
  CameraOptions,
  CameraState,
  ControlsPluginOptions,
  CoordinateSystem,
  CoreMapInstance,
  GeocodeOptions,
  GeocodeResult,
  GeocoderConfig,
  LocateResult,
  Locator,
  MapCapabilities,
  MapClickEvent,
  MapError,
  MapErrorCode,
  MapFullscreenChangeEvent,
  MapLoaderOptions,
  MapPlugin,
  MapProvider,
  MapRegionFieldNames,
  MapRegionOption,
  PoiItem,
  SdkState,
  SdkStatus,
  SearchOptions,
  SearchResponse,
  VendorId,
}

export type MapControlsConfig = ControlsPluginOptions
export type MapVendor = VendorId
export type MapCoordinateType = CoordinateSystem

export type MapPoiKey =
  'longitude' | 'latitude' | 'address' | 'name' | 'province' | 'city' | 'adcode' | 'countryCode' | 'country'

export type MapFieldNames = Partial<Record<MapPoiKey, string>>

export type MapSelectPopupProps = Record<string, any>

export interface MapValue {
  longitude?: number
  latitude?: number
  address?: string
  name?: string
  province?: string
  city?: string
  adcode?: string
  countryCode?: string
  country?: string
  [key: string]: any
}

export type MapModelValue = MapValue

export interface MapSuggestion {
  id?: string
  name?: string
  address?: string
  longitude?: number
  latitude?: number
  province?: string
  city?: string
  district?: string
  adcode?: string
  country?: string
  countryCode?: string
  needsDetail?: boolean
  raw?: unknown
  [key: string]: any
}

export interface MapSearchContext {
  signal: AbortSignal
  center?: [number, number]
}

export type MapSearchLoader = (
  query: string,
  context: MapSearchContext,
) => readonly MapSuggestion[] | Promise<readonly MapSuggestion[]>

export interface MapGeocoderContext {
  signal: AbortSignal
}

export type MapGeocoderHandler = (
  longitude: number,
  latitude: number,
  context: MapGeocoderContext,
) => Partial<GeocodeResult> | Promise<Partial<GeocodeResult>>

export type MapPhase = 'idle' | 'loading' | 'ready' | 'error'

export interface MapStatus {
  phase: MapPhase
  error?: Error
  duration?: number
}

export type MapLoadErrorSource = 'sdk' | 'search' | 'geocoder' | 'locate'

export interface MapEventPayloads {
  click: { lng: number; lat: number }
  'move-end': { lng: number; lat: number }
  'zoom-end': { zoom: number }
  'tiles-loaded': undefined
  locate: LocateResult
  'locate-error': MapError
  'fullscreen-change': MapFullscreenChangeEvent
}

export type MapEventName = keyof MapEventPayloads

export interface MapSelectReadSlotProps {
  value: MapValue | null
  text: string
  address: string
  name: string
  coordinates?: [number, number]
}

export interface MapExpose {
  getMap(): CoreMapInstance | undefined
  retry(): Promise<void>
  locate(): Promise<void>
}

export interface MapSelectExpose {
  focus(): void
  blur(): void
  open(): void
  close(): void
}

export interface MapSelectSlots extends Pick<SelectSlots, 'prefix' | 'suffix' | 'clear-icon' | 'loading-icon'> {
  read?(scope: MapSelectReadSlotProps): VNodeChild
}
