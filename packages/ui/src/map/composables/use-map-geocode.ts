import { ref, type ComputedRef } from 'vue'
import {
  reverseGeocode as standaloneReverseGeocode,
  type AdcodeResolver,
  type MapInstance as CoreMapInstance,
  type GeocodeResult,
} from '@sparknest/map-core'
import { createLatestTask } from '../core/task-runner'
import { isSameCoordinate, needsDisplayBackfill, readCoordinates, transformPoiToAlias } from '../core/value-model'
import type { MapGeocoderHandler, MapPoiKey, MapValue, MapVendor } from '../types'

export interface UseMapGeocodeOptions {
  alias: ComputedRef<Record<MapPoiKey, string>>
  scope: ComputedRef<MapPoiKey[]>
  getVendor: () => MapVendor
  getGeocoder: () => MapGeocoderHandler | undefined
  getAdcodeResolver: () => AdcodeResolver | undefined
  getShowName: () => boolean
  getMap?: () => CoreMapInstance | undefined
  isAlive: () => boolean
  notifyBusy?: (busy: boolean) => void
  onError: (error: unknown) => void
}

export function useMapGeocode(options: UseMapGeocodeOptions) {
  const isGeocoding = ref(false)
  const task = createLatestTask()

  const mapResult = (raw: Partial<GeocodeResult> | undefined, lng: number, lat: number): MapValue => {
    const mapped = transformPoiToAlias((raw ?? {}) as Record<string, any>, options.alias.value)
    mapped[options.alias.value.longitude] = lng
    mapped[options.alias.value.latitude] = lat
    return mapped
  }

  const performGeocode = async (lng: number, lat: number, signal: AbortSignal): Promise<MapValue | undefined> => {
    const map = options.getMap?.()
    if (map) {
      const data = await map.reverseGeocode([lng, lat], { signal })
      return mapResult(data, lng, lat)
    }
    const handler = options.getGeocoder()
    if (!handler) {
      return undefined
    }
    const data = await standaloneReverseGeocode([lng, lat], {
      handler: async (pos, ctx) =>
        ((await handler(pos.lng, pos.lat, { signal: ctx.signal })) ?? {}) as Partial<GeocodeResult>,
      vendor: options.getVendor(),
      adcodeResolver: options.getAdcodeResolver(),
      signal,
    })
    return mapResult(data, lng, lat)
  }

  const hooks = {
    onSchedule: () => {
      options.notifyBusy?.(true)
    },
    onStart: () => {
      isGeocoding.value = true
      options.notifyBusy?.(true)
    },
    onError: (error: unknown) => {
      if (options.isAlive()) {
        options.onError(error)
      }
    },
    onFinally: () => {
      isGeocoding.value = false
      if (options.isAlive()) {
        options.notifyBusy?.(false)
      }
    },
  }

  const reverseGeocodePoint = async (lng: number, lat: number): Promise<MapValue | undefined> => {
    if (!options.getMap?.() && !options.getGeocoder()) {
      return undefined
    }
    return task.run(({ signal }) => performGeocode(lng, lat, signal), hooks)
  }

  const scheduleReverseGeocode = (
    delayMs: number,
    getTarget: () => [number, number] | undefined,
    onResolved: (resolved: MapValue | undefined, coords: [number, number]) => void,
  ) => {
    task.schedule(
      delayMs,
      async ({ signal, isCurrent }) => {
        const target = getTarget()
        if (!target || !options.isAlive()) {
          return undefined
        }
        const resolved = await performGeocode(target[0], target[1], signal)
        if (!isCurrent() || !options.isAlive()) {
          return undefined
        }
        onResolved(resolved, target)
        return resolved
      },
      hooks,
    )
  }

  const resolveDisplayBackfill = async (
    value: MapValue | null,
    onResolved: (resolved: MapValue, coords: [number, number]) => void,
    getLatestValue: () => MapValue | null,
  ) => {
    const coords = readCoordinates(value, options.alias.value)
    if (!coords || (!options.getMap?.() && !options.getGeocoder())) {
      return
    }
    if (!needsDisplayBackfill(value, options.scope.value, options.alias.value, options.getShowName())) {
      return
    }
    const resolved = await reverseGeocodePoint(coords[0], coords[1])
    if (!resolved || !options.isAlive()) {
      return
    }
    const latestCoords = readCoordinates(getLatestValue(), options.alias.value)
    if (!isSameCoordinate(coords, latestCoords)) {
      return
    }
    onResolved(resolved, coords)
  }

  return {
    isGeocoding,
    cancel: (notifyEnd = true) => task.cancel(notifyEnd),
    reverseGeocodePoint,
    scheduleReverseGeocode,
    resolveDisplayBackfill,
  }
}
