import { ref, shallowRef, watch, type ComputedRef, type Ref } from 'vue'
import {
  createMap,
  locatePosition,
  type AdcodeResolver,
  type BuiltinVendorId,
  type CoordinateSystem,
  type MapInstance as CoreMapInstance,
  type GeocoderConfig,
  type GeocodeResult,
  type LocateResult,
  type Locator,
  type MapError,
  type MapFullscreenChangeEvent,
  type MapLoaderOptions,
  type MapProvider,
  type Unsubscribe,
} from '@sparknest/map-core'
import { controls, type ControlsPlugin, type ControlsPluginOptions } from '@sparknest/map-core/controls'
import { loadBuiltinProvider } from '@sparknest/map-core/providers'
import {
  DEFAULT_MAP_ZOOM,
  diffCamera,
  MOVE_END_GEOCODE_DEBOUNCE_MS,
  resolveEffectiveMapControls,
  toControlsPluginOptions,
  waitForStableCanvasBox,
} from '../core/config'
import { createLatestTask } from '../core/task-runner'
import { isSameCoordinate, readCoordinates } from '../core/value-model'
import type { MapGeocoderHandler, MapLoadErrorSource, MapPoiKey, MapStatus, MapValue, MapVendor } from '../types'

export interface UseMapEngineOptions {
  canvasRef: Ref<HTMLElement | undefined>
  alias: ComputedRef<Record<MapPoiKey, string>>
  hasEngineSource: ComputedRef<boolean>
  engineConfigSig: ComputedRef<string>
  isDisabled: () => boolean
  isReadonly: () => boolean
  isAlive: () => boolean
  isActive: () => boolean
  isMounted: () => boolean
  getVendor: () => MapVendor
  getProvider: () => MapProvider | undefined
  getApiKey: () => string | undefined
  getSecurityJsCode: () => string | undefined
  getServiceHost: () => string | undefined
  getMapId: () => string | undefined
  getSdkUrl: () => string | undefined
  getPlugins: () => string[] | undefined
  getLanguage: () => string | undefined
  getRegion: () => string | undefined
  getCoordinateType: () => CoordinateSystem | undefined
  getLoader: () => MapLoaderOptions | undefined
  getGeocoder: () => MapGeocoderHandler | undefined
  getAdcodeResolver: () => AdcodeResolver | undefined
  getLocator: () => Locator | undefined
  getControls: () => boolean | ControlsPluginOptions | undefined
  getCenter: () => [number, number] | undefined
  getZoom: () => number | undefined
  getInitialCenter: () => [number, number]
  getDraft: () => MapValue
  syncDraftFromModel: () => void
  onStatus: (status: MapStatus) => void
  onError: (error: unknown, source: MapLoadErrorSource) => void
  onReady: () => void
  onAfterInit: () => Promise<void>
  commitUserValue: (nextDraft: MapValue) => void
  cancelGeocode: (notifyEnd?: boolean) => void
  reverseGeocodePoint: (lng: number, lat: number) => Promise<MapValue | undefined>
  scheduleReverseGeocode: (
    delayMs: number,
    getTarget: () => [number, number] | undefined,
    onResolved: (resolved: MapValue | undefined, coords: [number, number]) => void,
  ) => void
  emitEvent: {
    click: (payload: { lng: number; lat: number }) => void
    moveEnd: (payload: { lng: number; lat: number }) => void
    zoomEnd: (payload: { zoom: number }) => void
    tilesLoaded: () => void
    locate: (payload: LocateResult) => void
    locateError: (err: MapError) => void
    fullscreenChange: (payload: MapFullscreenChangeEvent) => void
  }
}

export function useMapEngine(options: UseMapEngineOptions) {
  const mapStatus = ref<MapStatus>({ phase: options.hasEngineSource.value ? 'loading' : 'idle' })
  const mapInstance = shallowRef<CoreMapInstance | undefined>()
  const actualCamera = ref({
    lng: 116.397428,
    lat: 39.90923,
    zoom: options.getZoom() ?? DEFAULT_MAP_ZOOM,
  })

  let controlsPlugin: ControlsPlugin | undefined
  const unsubs: Unsubscribe[] = []
  let sdkGen = 0
  const locateTask = createLatestTask()

  const setStatus = (next: MapStatus) => {
    mapStatus.value = next
    if (options.isAlive()) {
      options.onStatus(next)
    }
  }

  const releaseEngine = () => {
    sdkGen++
    locateTask.cancel(false)
    options.cancelGeocode(false)
    for (const off of unsubs) {
      try {
        off()
      } catch {
        // Ignore teardown errors
      }
    }
    unsubs.length = 0
    controlsPlugin = undefined
    const prev = mapInstance.value
    mapInstance.value = undefined
    try {
      prev?.destroy()
    } catch {
      // Ignore teardown errors
    }
  }

  const panMapTo = (lng: number, lat: number, zoom?: number) => {
    actualCamera.value = {
      lng,
      lat,
      zoom: typeof zoom === 'number' && Number.isFinite(zoom) ? zoom : actualCamera.value.zoom,
    }
    const map = mapInstance.value
    if (!map) {
      return
    }
    options.cancelGeocode(true)
    map.setCamera({
      center: [lng, lat],
      ...(typeof zoom === 'number' && Number.isFinite(zoom) ? { zoom } : {}),
      animate: false,
    })
  }

  const buildGeocoderConfig = (): GeocoderConfig => ({
    handler: options.getGeocoder()
      ? async (pos, ctx) =>
          ((await options.getGeocoder()?.(pos.lng, pos.lat, { signal: ctx.signal })) ?? {}) as Partial<GeocodeResult>
      : undefined,
    sdk: true,
    adcodeResolver: (ctx) => options.getAdcodeResolver()?.(ctx),
  })

  const isStale = (gen: number) => !options.isAlive() || !options.isActive() || gen !== sdkGen

  const initEngine = async () => {
    releaseEngine()
    options.syncDraftFromModel()
    const initialCenter = options.getInitialCenter()
    actualCamera.value = {
      lng: initialCenter[0],
      lat: initialCenter[1],
      zoom: options.getZoom() ?? actualCamera.value.zoom ?? DEFAULT_MAP_ZOOM,
    }
    if (!options.isAlive() || !options.isActive() || !options.isMounted() || !options.canvasRef.value) {
      return
    }
    if (!options.hasEngineSource.value) {
      setStatus({ phase: 'idle' })
      await options.onAfterInit()
      return
    }

    const gen = ++sdkGen
    const startedAt = Date.now()
    setStatus({ phase: 'loading' })

    let provider = options.getProvider()
    try {
      if (!provider) {
        provider = await loadBuiltinProvider(options.getVendor() as BuiltinVendorId, {
          apiKey: options.getApiKey() ?? '',
          securityJsCode: options.getSecurityJsCode(),
          serviceHost: options.getServiceHost(),
          mapId: options.getMapId(),
          sdkUrl: options.getSdkUrl(),
          plugins: options.getPlugins(),
          language: options.getLanguage(),
          region: options.getRegion(),
          loader: options.getLoader(),
        })
      }
    } catch (error) {
      if (!options.isAlive() || gen !== sdkGen) {
        return
      }
      setStatus({ phase: 'error', error: error instanceof Error ? error : new Error(String(error)) })
      options.onError(error, 'sdk')
      return
    }

    if (isStale(gen) || !options.canvasRef.value) {
      return
    }
    await waitForStableCanvasBox(options.canvasRef.value)
    if (isStale(gen) || !options.canvasRef.value) {
      return
    }

    const initialZoom = options.getZoom() ?? DEFAULT_MAP_ZOOM
    try {
      const plugin = controls(
        toControlsPluginOptions(
          resolveEffectiveMapControls(options.getControls(), options.isDisabled(), options.isReadonly()),
          options.getLoader()?.nonce,
        ),
      )
      controlsPlugin = plugin
      const map = await createMap({
        container: options.canvasRef.value,
        provider,
        center: initialCenter,
        zoom: initialZoom,
        coordinateType: options.getCoordinateType(),
        dragEnable: !options.isDisabled(),
        zoomEnable: !options.isDisabled(),
        autoResize: true,
        geocoder: options.getGeocoder() || options.getAdcodeResolver() ? buildGeocoderConfig() : undefined,
        locator: options.getLocator(),
        plugins: [plugin],
      })
      if (isStale(gen)) {
        map.destroy()
        return
      }
      actualCamera.value = { lng: initialCenter[0], lat: initialCenter[1], zoom: initialZoom }
      mapInstance.value = map

      unsubs.push(
        map.on('click', (e) => options.emitEvent.click({ lng: e.lng, lat: e.lat })),
        map.on('zoomEnd', (e) => {
          actualCamera.value = { ...actualCamera.value, zoom: e.zoom }
          options.emitEvent.zoomEnd({ zoom: e.zoom })
        }),
        map.on('tilesLoaded', () => options.emitEvent.tilesLoaded()),
        map.on('fullscreenChange', (e) => options.emitEvent.fullscreenChange(e)),
        map.on('locateError', (err) => {
          options.emitEvent.locateError(err)
          options.onError(err, 'locate')
        }),
        map.on('locate', (e) => {
          options.emitEvent.locate(e)
          if (isStale(gen) || options.isDisabled() || options.isReadonly()) {
            return
          }
          actualCamera.value = { ...actualCamera.value, lng: e.lng, lat: e.lat }
          options.cancelGeocode(true)
          void locateTask.run(async ({ isCurrent }) => {
            const resolved = await options.reverseGeocodePoint(e.lng, e.lat)
            if (isStale(gen) || !isCurrent()) {
              return
            }
            options.commitUserValue(
              resolved ?? { [options.alias.value.longitude]: e.lng, [options.alias.value.latitude]: e.lat },
            )
          })
        }),
        map.on('moveEnd', (e) => {
          if (isStale(gen) || mapInstance.value !== map) {
            return
          }
          const { lng, lat } = e.center
          actualCamera.value = { lng, lat, zoom: e.zoom }
          options.emitEvent.moveEnd({ lng, lat })
          if (e.source === 'programmatic' || options.isDisabled() || options.isReadonly()) {
            return
          }
          if (isSameCoordinate(readCoordinates(options.getDraft(), options.alias.value), [lng, lat])) {
            return
          }
          options.scheduleReverseGeocode(
            MOVE_END_GEOCODE_DEBOUNCE_MS,
            () => {
              if (isStale(gen) || mapInstance.value !== map || options.isDisabled() || options.isReadonly()) {
                return undefined
              }
              const target: [number, number] = [actualCamera.value.lng, actualCamera.value.lat]
              return isSameCoordinate(readCoordinates(options.getDraft(), options.alias.value), target)
                ? undefined
                : target
            },
            (resolved, target) => {
              if (isStale(gen)) {
                return
              }
              options.commitUserValue(
                resolved ?? {
                  [options.alias.value.longitude]: target[0],
                  [options.alias.value.latitude]: target[1],
                },
              )
            },
          )
        }),
      )

      setStatus({ phase: 'ready', duration: Date.now() - startedAt })
      options.onReady()
      await options.onAfterInit()
    } catch (error) {
      if (!options.isAlive() || gen !== sdkGen) {
        return
      }
      releaseEngine()
      setStatus({ phase: 'error', error: error instanceof Error ? error : new Error(String(error)) })
      options.onError(error, 'sdk')
    }
  }

  const locateMe = async () => {
    if (options.isDisabled() || options.isReadonly() || !options.isAlive() || !options.isActive()) {
      return
    }
    const map = mapInstance.value
    if (map) {
      try {
        await map.locate()
      } catch {
        // Handled by map 'locateError' subscription
      }
      return
    }
    await locateTask.run(
      async ({ signal, isCurrent }) => {
        const res = await locatePosition({
          locator: options.getLocator(),
          vendor: options.getVendor(),
          coordinateType: options.getCoordinateType(),
          signal,
        })
        if (!options.isAlive() || !options.isActive() || !isCurrent()) {
          return
        }
        panMapTo(res.lng, res.lat)
        const resolved = await options.reverseGeocodePoint(res.lng, res.lat)
        if (!options.isAlive() || !options.isActive() || !isCurrent()) {
          return
        }
        options.commitUserValue(
          resolved ?? { [options.alias.value.longitude]: res.lng, [options.alias.value.latitude]: res.lat },
        )
      },
      {
        onError: (error) => {
          if (options.isAlive() && options.isActive()) {
            options.onError(error, 'locate')
          }
        },
      },
    )
  }

  watch(
    () => [options.getControls(), options.isDisabled(), options.isReadonly()] as const,
    ([controlsCfg, isDisabled, isReadonly]) => {
      controlsPlugin?.update(
        toControlsPluginOptions(
          resolveEffectiveMapControls(controlsCfg, isDisabled, isReadonly),
          options.getLoader()?.nonce,
        ),
      )
      mapInstance.value?.setInteraction({ dragEnable: !isDisabled, zoomEnable: !isDisabled })
    },
    { deep: true },
  )

  watch(
    () => [options.engineConfigSig.value, options.getProvider()] as const,
    () => {
      if (!options.isMounted() || !options.isAlive() || !options.isActive()) {
        return
      }
      void initEngine()
    },
  )

  watch(
    () => {
      const c = options.getCenter()
      return [c?.[0], c?.[1], options.getZoom()] as const
    },
    ([centerLng, centerLat, zoom], [prevLng, prevLat, prevZoom]) => {
      if (centerLng === prevLng && centerLat === prevLat && zoom === prevZoom) {
        return
      }
      const targetCenter: [number, number] | undefined =
        typeof centerLng === 'number' && typeof centerLat === 'number' ? [centerLng, centerLat] : undefined
      const diff = diffCamera({ center: targetCenter, zoom }, actualCamera.value)
      if (!diff.needsMove) {
        return
      }
      panMapTo(diff.center?.lng ?? actualCamera.value.lng, diff.center?.lat ?? actualCamera.value.lat, diff.zoom)
    },
  )

  return {
    mapStatus,
    mapInstance,
    actualCamera,
    initEngine,
    releaseEngine,
    panMapTo,
    locateMe,
  }
}
