import type { PoiItem } from '@sparknest/map-core'
import type { MapPoiKey, MapSuggestion, MapValue, MapVendor } from '../types'

export const poiFields: readonly MapPoiKey[] = [
  'longitude',
  'latitude',
  'address',
  'name',
  'province',
  'city',
  'adcode',
  'countryCode',
  'country',
] as const

export const DEFAULT_POI_SCOPE: MapPoiKey[] = [...poiFields]

export const DEFAULT_POI_ALIAS: Record<MapPoiKey, string> = {
  longitude: 'longitude',
  latitude: 'latitude',
  address: 'address',
  name: 'name',
  province: 'province',
  city: 'city',
  adcode: 'adcode',
  countryCode: 'countryCode',
  country: 'country',
}

export const DEFAULT_DOMESTIC_CENTER: [number, number] = [116.397428, 39.90923]
export const DEFAULT_INTERNATIONAL_CENTER: [number, number] = [151.2093, -33.8688]

const isFilled = (v: unknown): boolean => v !== undefined && v !== null && v !== ''

export function resolvePoiAlias(alias?: Partial<Record<MapPoiKey, string>>): Record<MapPoiKey, string> {
  const result = { ...DEFAULT_POI_ALIAS }
  if (!alias) {
    return result
  }
  for (const key of poiFields) {
    const mapped = alias[key]
    if (typeof mapped === 'string' && mapped.trim()) {
      result[key] = mapped
    }
  }
  return result
}

export function resolvePoiScope(scope?: readonly MapPoiKey[]): MapPoiKey[] {
  if (!Array.isArray(scope) || scope.length === 0) {
    return [...DEFAULT_POI_SCOPE]
  }
  const filtered = scope.filter((key): key is MapPoiKey => poiFields.includes(key))
  return filtered.length > 0 ? filtered : [...DEFAULT_POI_SCOPE]
}

export function hasValidCoordinate(value: unknown): boolean {
  return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value))
}

export function isSameCoordinate(
  a?: readonly [number, number],
  b?: readonly [number, number],
  epsilon = 1e-6,
): boolean {
  if (!a || !b) {
    return false
  }
  return Math.abs(a[0] - b[0]) <= epsilon && Math.abs(a[1] - b[1]) <= epsilon
}

export function readCoordinates(
  source: Record<string, any> | null | undefined,
  alias: Record<MapPoiKey, string>,
): [number, number] | undefined {
  if (!source || typeof source !== 'object') {
    return undefined
  }
  const lng = source[alias.longitude]
  const lat = source[alias.latitude]
  return hasValidCoordinate(lng) && hasValidCoordinate(lat) ? [Number(lng), Number(lat)] : undefined
}

export function resolveInitialCenter(options: {
  vendor?: MapVendor
  center?: [number, number]
  value?: Record<string, any> | null
  defaultValue?: Record<string, any> | null
  alias: Record<MapPoiKey, string>
}): [number, number] {
  const { vendor, center, value, defaultValue, alias } = options
  const fromValue = readCoordinates(value, alias)
  if (fromValue) {
    return fromValue
  }
  const fromDefault = readCoordinates(defaultValue, alias)
  if (fromDefault) {
    return fromDefault
  }
  if (center && hasValidCoordinate(center[0]) && hasValidCoordinate(center[1])) {
    return [Number(center[0]), Number(center[1])]
  }
  return vendor === 'google' ? [...DEFAULT_INTERNATIONAL_CENTER] : [...DEFAULT_DOMESTIC_CENTER]
}

export function mergeDefinedFields(
  base: Record<string, any> | null | undefined,
  patch?: Record<string, any> | null,
): MapValue {
  const result: MapValue = {}
  for (const src of [base, patch]) {
    if (!src || typeof src !== 'object') {
      continue
    }
    for (const [k, v] of Object.entries(src)) {
      if (v !== undefined) {
        result[k] = v
      }
    }
  }
  return result
}

export function dataToScope(options: {
  origin: Record<string, any> | null | undefined
  scope: readonly MapPoiKey[]
  alias: Record<MapPoiKey, string>
}): MapValue {
  const { origin, scope, alias } = options
  const result: MapValue = {}
  if (!origin || typeof origin !== 'object') {
    return result
  }
  for (const key of scope) {
    const targetKey = alias[key]
    if (origin[targetKey] !== undefined) {
      result[targetKey] = origin[targetKey]
    }
  }
  return result
}

export function composeCommittedValue(options: {
  previous: Record<string, any> | null | undefined
  draft: Record<string, any>
  scope: readonly MapPoiKey[]
  alias: Record<MapPoiKey, string>
}): { value: MapValue; scoped: MapValue; full: MapValue } {
  const { previous, draft, scope, alias } = options
  const scoped = dataToScope({ origin: draft, scope, alias })
  const scopedKeys = new Set(scope.map((key) => alias[key]))
  const value: MapValue = {}
  if (previous && typeof previous === 'object') {
    for (const [k, v] of Object.entries(previous)) {
      if (!scopedKeys.has(k)) {
        value[k] = v
      }
    }
  }
  Object.assign(value, scoped)
  return { value, scoped, full: mergeDefinedFields(draft) }
}

export function transformPoiToAlias(
  raw: Record<string, any> | null | undefined,
  alias: Record<MapPoiKey, string>,
): MapValue {
  if (!raw || typeof raw !== 'object') {
    return {}
  }
  const normalized: Partial<Record<MapPoiKey, unknown>> = {
    longitude: raw.longitude ?? raw.lng ?? raw.location?.lng,
    latitude: raw.latitude ?? raw.lat ?? raw.location?.lat,
    address: raw.address ?? raw.formattedAddress,
    name: raw.name ?? raw.poi,
    province: raw.province,
    city: raw.city,
    adcode: raw.adcode ?? raw.area_code,
    countryCode: raw.countryCode ?? raw.country_code,
    country: raw.country,
  }
  const result: MapValue = {}
  for (const key of poiFields) {
    const targetKey = alias[key]
    const val = normalized[key] ?? raw[targetKey]
    if (key === 'longitude' || key === 'latitude') {
      if (hasValidCoordinate(val)) {
        result[targetKey] = Number(val)
      }
    } else if (isFilled(val)) {
      result[targetKey] = String(val)
    }
  }
  return result
}

export function mergeScopedPoiFields(options: {
  target: Record<string, any>
  origin: Record<string, any>
  scope: readonly MapPoiKey[]
  alias: Record<MapPoiKey, string>
  exclude?: readonly MapPoiKey[]
  onlyMissing?: boolean
}): MapValue {
  const { target, origin, scope, alias, exclude = [], onlyMissing = false } = options
  const next = mergeDefinedFields(target)
  for (const key of scope) {
    if (exclude.includes(key)) {
      continue
    }
    const targetKey = alias[key]
    const incoming = origin[targetKey]
    if (!isFilled(incoming)) {
      continue
    }
    if (onlyMissing && isFilled(next[targetKey])) {
      continue
    }
    next[targetKey] = incoming
  }
  return next
}

export function hasMissingScopedFields(
  value: Record<string, any> | null | undefined,
  scope: readonly MapPoiKey[],
  alias: Record<MapPoiKey, string>,
): boolean {
  if (!value || !readCoordinates(value, alias)) {
    return false
  }
  return scope.some((key) => key !== 'longitude' && key !== 'latitude' && !isFilled(value[alias[key]]))
}

export function needsDisplayBackfill(
  value: Record<string, any> | null | undefined,
  scope: readonly MapPoiKey[],
  alias: Record<MapPoiKey, string>,
  showName = false,
): boolean {
  if (!value || !readCoordinates(value, alias)) {
    return false
  }
  if (scope.includes('address')) {
    const addr = value[alias.address]
    return typeof addr !== 'string' || addr.trim() === ''
  }
  if (showName && scope.includes('name')) {
    const name = value[alias.name]
    return typeof name !== 'string' || name.trim() === ''
  }
  return hasMissingScopedFields(value, scope, alias)
}

export function hasScopedValueChanged(
  prev: Record<string, any> | null | undefined,
  next: Record<string, any> | null | undefined,
  scope: readonly MapPoiKey[],
  alias: Record<MapPoiKey, string>,
): boolean {
  if ((prev == null) !== (next == null)) {
    return true
  }
  const a = dataToScope({ origin: prev, scope, alias })
  const b = dataToScope({ origin: next, scope, alias })
  return scope.some((key) => a[alias[key]] !== b[alias[key]])
}

export function buildClearedMapValue(
  previous: Record<string, any> | null | undefined,
  scope: readonly MapPoiKey[],
  alias: Record<MapPoiKey, string>,
): MapValue {
  const base = previous && typeof previous === 'object' ? { ...previous } : {}
  for (const key of scope) {
    base[alias[key]] = undefined
  }
  return base
}

export function isMapValueEmpty(
  value: MapValue | null | undefined,
  alias: Record<MapPoiKey, string>,
  emptyValues?: readonly unknown[],
): boolean {
  if (emptyValues?.includes(value) || value === null || value === undefined) {
    return true
  }
  if (typeof value !== 'object') {
    return !value
  }
  const address = value[alias.address]
  const name = value[alias.name]
  return !(
    (typeof address === 'string' && address.trim() !== '') ||
    (typeof name === 'string' && name.trim() !== '') ||
    readCoordinates(value, alias)
  )
}

export function formatMapDisplayText(
  value: MapValue | null | undefined,
  alias: Record<MapPoiKey, string>,
  showName = false,
): string {
  if (!value || typeof value !== 'object') {
    return ''
  }
  const address = typeof value[alias.address] === 'string' ? value[alias.address].trim() : ''
  const name = typeof value[alias.name] === 'string' ? value[alias.name].trim() : ''
  if (showName && name && address && name !== address) {
    return `${name} (${address})`
  }
  if (address) {
    return address
  }
  if (name) {
    return name
  }
  const coords = readCoordinates(value, alias)
  return coords ? `${coords[0]}, ${coords[1]}` : ''
}

const LNG_LAT_QUERY_RE = /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/
const DIRECT_COORDINATE_KEY = '__directCoordinate'

export function parseLngLatQuery(query: string): [number, number] | undefined {
  const match = LNG_LAT_QUERY_RE.exec(query)
  if (!match) {
    return undefined
  }
  const lng = Number(match[1])
  const lat = Number(match[2])
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) {
    return undefined
  }
  if (lng < -180 || lng > 180 || lat < -90 || lat > 90) {
    return undefined
  }
  return [lng, lat]
}

export function createDirectCoordinateSuggestion(coords: [number, number]): MapSuggestion {
  const text = `${coords[0]}, ${coords[1]}`
  const suggestion: MapSuggestion = {
    name: text,
    address: text,
    longitude: coords[0],
    latitude: coords[1],
  }
  Object.defineProperty(suggestion, DIRECT_COORDINATE_KEY, { value: true, enumerable: false })
  return suggestion
}

export function isDirectCoordinateSuggestion(item: MapSuggestion | null | undefined): boolean {
  return Boolean(item && (item as Record<string, any>)[DIRECT_COORDINATE_KEY] === true)
}

export function mapPoiItemsToSuggestions(items: readonly PoiItem[]): MapSuggestion[] {
  return items.map((item) => ({
    ...item,
    longitude: item.location?.lng,
    latitude: item.location?.lat,
  }))
}

export function normalizeSearchSuggestions(raw: unknown): MapSuggestion[] {
  const list = Array.isArray(raw)
    ? raw
    : Array.isArray((raw as any)?.list)
      ? (raw as any).list
      : Array.isArray((raw as any)?.data)
        ? (raw as any).data
        : []
  return list
    .filter((item: unknown): item is Record<string, any> => Boolean(item && typeof item === 'object'))
    .map((item: Record<string, any>) => {
      const lng = item.longitude ?? item.lng ?? item.location?.lng
      const lat = item.latitude ?? item.lat ?? item.location?.lat
      return {
        ...item,
        name: item.name ?? item.poi ?? item.title ?? item.address ?? '',
        address: item.address ?? item.district ?? item.name ?? '',
        longitude: hasValidCoordinate(lng) ? Number(lng) : undefined,
        latitude: hasValidCoordinate(lat) ? Number(lat) : undefined,
      }
    })
}
