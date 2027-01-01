import type { MapLoaderOptions } from '@sparknest/map-core'
import type { ControlsPluginOptions } from '@sparknest/map-core/controls'

export const MOVE_END_GEOCODE_DEBOUNCE_MS = 120
export const DEFAULT_MAP_ZOOM = 15
export const DEFAULT_SEARCH_DELAY = 300

export const MAP_FORWARDED_PROP_KEYS = [
  'vendor',
  'provider',
  'apiKey',
  'securityJsCode',
  'serviceHost',
  'mapId',
  'sdkUrl',
  'plugins',
  'language',
  'region',
  'coordinateType',
  'adcodeResolver',
  'locator',
  'loader',
  'search',
  'geocoder',
  'searchDelay',
  'fields',
  'fieldNames',
  'center',
  'zoom',
  'searchable',
  'showName',
  'controls',
  'showEditButton',
  'showTips',
  'popupContainer',
] as const

export interface CameraProps {
  center?: [number, number]
  zoom?: number
}

export interface ActualCamera {
  lng: number
  lat: number
  zoom: number
}

export interface CameraDiffResult {
  needsMove: boolean
  center?: { lng: number; lat: number }
  zoom?: number
}

export function diffCamera(props: CameraProps, actual: ActualCamera, epsilon = 1e-6): CameraDiffResult {
  const result: CameraDiffResult = { needsMove: false }
  if (
    props.center &&
    Number.isFinite(props.center[0]) &&
    Number.isFinite(props.center[1]) &&
    (Math.abs(props.center[0] - actual.lng) > epsilon || Math.abs(props.center[1] - actual.lat) > epsilon)
  ) {
    result.center = { lng: props.center[0], lat: props.center[1] }
    result.needsMove = true
  }
  if (typeof props.zoom === 'number' && Number.isFinite(props.zoom) && Math.abs(props.zoom - actual.zoom) > 0.01) {
    result.zoom = props.zoom
    result.needsMove = true
  }
  return result
}

export function isControlledCamera(props: CameraProps): boolean {
  return props.center !== undefined || props.zoom !== undefined
}

export function resolveEffectiveMapControls(
  controls: boolean | ControlsPluginOptions | undefined,
  disabled: boolean,
  readonly: boolean,
): boolean | ControlsPluginOptions | undefined {
  if (disabled || controls === false) {
    return false
  }
  if (readonly) {
    const base: ControlsPluginOptions = typeof controls === 'object' && controls !== null ? controls : {}
    return { ...base, locate: false }
  }
  return controls
}

export function toControlsPluginOptions(
  controls: boolean | ControlsPluginOptions | undefined,
  nonce?: string,
): boolean | ControlsPluginOptions {
  if (controls === false) {
    return false
  }
  const base: ControlsPluginOptions = typeof controls === 'object' && controls !== null ? controls : {}
  return nonce ? { ...base, nonce } : base
}

export function pickForwardedMapProps(source: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {}
  for (const key of MAP_FORWARDED_PROP_KEYS) {
    const val = source[key]
    if (val !== undefined) {
      result[key] = val
    }
  }
  return result
}

export function pickPopupProps(
  raw: Record<string, any> | undefined,
  ownedKeys: ReadonlySet<string>,
): Record<string, any> {
  if (!raw || typeof raw !== 'object') {
    return {}
  }
  const next: Record<string, any> = {}
  for (const [key, val] of Object.entries(raw)) {
    if (!ownedKeys.has(key)) {
      next[key] = val
    }
  }
  return next
}

export function serializeEngineConfig(config: {
  vendor?: string
  apiKey?: string
  securityJsCode?: string
  serviceHost?: string
  mapId?: string
  sdkUrl?: string
  plugins?: readonly string[]
  language?: string
  region?: string
  coordinateType?: string
  loader?: MapLoaderOptions
}): string {
  const loaderEntries =
    config.loader && typeof config.loader === 'object'
      ? Object.entries(config.loader)
          .filter(([, v]) => typeof v !== 'function' && v !== undefined)
          .sort(([a], [b]) => a.localeCompare(b))
      : []

  const normalizedPlugins = Array.isArray(config.plugins)
    ? Array.from(new Set(config.plugins.map((item) => String(item).trim()).filter(Boolean)))
    : []

  return JSON.stringify([
    config.vendor ?? 'amap',
    config.apiKey ?? '',
    config.securityJsCode ?? '',
    config.serviceHost ?? '',
    config.mapId ?? '',
    config.sdkUrl ?? '',
    normalizedPlugins,
    config.language ?? '',
    config.region ?? '',
    config.coordinateType ?? '',
    loaderEntries,
  ])
}

export async function waitForStableCanvasBox(canvasEl: HTMLElement): Promise<void> {
  if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
    return
  }
  if (canvasEl.offsetWidth <= 0 || canvasEl.offsetHeight <= 0) {
    return
  }
  const isBoxStable = () => {
    const w = canvasEl.offsetWidth
    const h = canvasEl.offsetHeight
    if (w <= 0 || h <= 0) {
      return true
    }
    const rect = canvasEl.getBoundingClientRect()
    if (Math.abs(rect.width - w) > 0.5 || Math.abs(rect.height - h) > 0.5) {
      return false
    }
    return !canvasEl.closest?.('.zoom-modal-enter-active, .zoom-modal-appear-active')
  }
  if (isBoxStable()) {
    return
  }
  await new Promise<void>((resolve) => {
    let settled = false
    let stableFrames = 0
    const finish = () => {
      if (settled) {
        return
      }
      settled = true
      window.clearTimeout(fallbackTimer)
      resolve()
    }
    const fallbackTimer = window.setTimeout(finish, 420)
    const tick = () => {
      if (settled) {
        return
      }
      if (isBoxStable()) {
        if (++stableFrames >= 2) {
          finish()
          return
        }
      } else {
        stableFrames = 0
      }
      window.requestAnimationFrame(tick)
    }
    window.requestAnimationFrame(tick)
  })
}
