/**
 * Maple Map 共享 Props（与 Cedar 对齐的 vendor/search/geocoder 对象化 API）。
 */
import type { PropType } from 'vue'

export type PoiKey =
  'longitude' | 'latitude' | 'address' | 'name' | 'province' | 'city' | 'adcode' | 'countryCode' | 'country'

export type MapVendor = 'amap' | 'qqmap' | 'google' | 'bmapgl'

export interface MapSearchConfig {
  mode: 'vendor' | 'endpoint' | 'handler'
  endpoint?: string
  handler?: (keywords: string) => Promise<unknown[]>
  debounceMs?: number
}

export interface MapGeocoderConfig {
  handler?: (lng: number, lat: number) => Promise<unknown>
  endpoint?: string
  vendorDirect?: { key: string; url?: string }
}

export const mapSelectProps = {
  modelValue: { type: Object, default: undefined },
  vendor: { type: String as PropType<MapVendor>, default: 'amap' },
  mapKey: { type: String, default: undefined },
  securityJsCode: { type: String, default: undefined },
  search: { type: Object as PropType<MapSearchConfig>, default: undefined },
  geocoder: { type: Object as PropType<MapGeocoderConfig>, default: undefined },
  valueKeyAlias: { type: Object as PropType<Partial<Record<PoiKey, string>>>, default: undefined },
  valueKeyScope: { type: Array as PropType<PoiKey[]>, default: undefined },
  defaultValue: { type: Object, default: undefined },
  disabled: { type: Boolean, default: false },
  clearable: { type: Boolean, default: false },
  mapStyle: { type: Object, default: () => ({ height: '60vh' }) },
  popupContainer: { type: [String, Object], default: undefined },
  showName: { type: Boolean, default: false },
  showLocateMeButton: { type: Boolean, default: false },
  showEditAddressButton: { type: Boolean, default: false },
  showMapTips: { type: Boolean, default: false }, // 移动端默认关闭
}
