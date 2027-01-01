import { shallowRef, type InjectionKey, type ShallowRef } from 'vue'
import { defaultCommonPlaceholderSelect } from '../../locale/defaults/common'
import { defaultFieldPickerConfirmButtonText } from '../../locale/defaults/field'
import {
  defaultMapDragAndSelectTips,
  defaultMapEditAddress,
  defaultMapInitError,
  defaultMapLocateFailed,
  defaultMapLocateMe,
  defaultMapNoData,
  defaultMapNoSdkTips,
  defaultMapRetry,
  defaultMapSearchPlaceholder,
  defaultMapTitle,
} from '../../locale/defaults/map'
import { defaultTemporalPickerCancel } from '../../locale/defaults/temporal'
import { t as globalT } from '../../locale/state'
import { MAP_FORWARDED_PROP_KEYS } from '../core/config'

const MAP_LOCALE_FALLBACKS: Record<string, string> = {
  'common.placeholderSelect': defaultCommonPlaceholderSelect,
  pickerCancelButtonText: defaultTemporalPickerCancel,
  pickerConfirmButtonText: defaultFieldPickerConfirmButtonText,
  'map.initError': defaultMapInitError,
  'map.retry': defaultMapRetry,
  'map.searchPlaceholder': defaultMapSearchPlaceholder,
  'map.title': defaultMapTitle,
  'map.noData': defaultMapNoData,
  'map.dragAndSelectTips': defaultMapDragAndSelectTips,
  'map.locateMe': defaultMapLocateMe,
  'map.locateFailed': defaultMapLocateFailed,
  'map.editAddress': defaultMapEditAddress,
  'map.noSdkTips': defaultMapNoSdkTips,
}

export function resolveMapLocaleText(
  providerT: ((id: string) => string | undefined) | null | undefined,
  key: string,
): string {
  const translated = providerT?.(key) ?? (globalT(key as any) as string | undefined)
  return translated ?? MAP_LOCALE_FALLBACKS[key] ?? ''
}

export const mapGeocodingBusyKey: InjectionKey<(busy: boolean) => void> = Symbol('map-geocoding-busy')

export const mapRuntimeDefaults: ShallowRef<Record<string, any>> = shallowRef({})
export const mapSelectRuntimeDefaults: ShallowRef<Record<string, any>> = shallowRef({})

export function updateMapRuntimeDefaults(
  target: ShallowRef<Record<string, any>>,
  defaults: Record<string, any>,
  allowedProps: Record<string, any>,
): void {
  if (!defaults || typeof defaults !== 'object') {
    return
  }
  const next = { ...target.value }
  for (const [key, value] of Object.entries(defaults)) {
    if (!Object.prototype.hasOwnProperty.call(allowedProps, key)) {
      continue
    }
    if (value === undefined) {
      delete next[key]
    } else {
      next[key] = value
    }
  }
  target.value = next
}

export function hasExplicitVnodeProp(rawProps: Record<string, any> | null | undefined, camelKey: string): boolean {
  if (!rawProps) {
    return false
  }
  if (Object.prototype.hasOwnProperty.call(rawProps, camelKey) && rawProps[camelKey] !== undefined) {
    return true
  }
  const kebabKey = camelKey.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)
  return (
    kebabKey !== camelKey &&
    Object.prototype.hasOwnProperty.call(rawProps, kebabKey) &&
    rawProps[kebabKey] !== undefined
  )
}

export function readVuePropDefault<T = any>(propDef: any): T | undefined {
  if (!propDef || typeof propDef !== 'object' || propDef.default === undefined) {
    return undefined
  }
  if (propDef.type === Function) {
    return propDef.default as T
  }
  return typeof propDef.default === 'function' ? (propDef.default() as T) : (propDef.default as T)
}

export function createPropResolver<T extends Record<string, any>>(
  props: T,
  getRawVnodeProps: () => Record<string, any> | null | undefined,
  runtimeRef: ShallowRef<Record<string, any>>,
) {
  const own = <K extends keyof T>(key: K): T[K] => {
    const raw = getRawVnodeProps()
    if (hasExplicitVnodeProp(raw, key as string)) {
      return props[key]
    }
    const runtime = runtimeRef.value
    if (Object.prototype.hasOwnProperty.call(runtime, key)) {
      return runtime[key as string]
    }
    return props[key]
  }

  const withFallback = <K extends keyof T>(key: K, fallbackRef: ShallowRef<Record<string, any>>): T[K] => {
    const val = own(key)
    if (val !== undefined) {
      return val
    }
    const fallback = fallbackRef.value
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key as string] : val
  }

  const pickForwarded = (): Record<string, any> => {
    const result: Record<string, any> = {}
    for (const key of MAP_FORWARDED_PROP_KEYS) {
      const val = own(key as keyof T)
      if (val !== undefined) {
        result[key] = val
      }
    }
    return result
  }

  return { own, withFallback, pickForwarded }
}
