import { inject, ref, type Ref } from 'vue'
import type { IMap, MapContext, MapEventBridge } from '@nexivo/map-core'
import { mapContextKey, mapEventBridgeKey, mapKey, mapStatusKey, type MapStatus } from './protocol'

export function useMap(): Ref<IMap | undefined> {
  return inject(mapKey, ref(undefined))
}

export function useMapContext(): Ref<MapContext | undefined> {
  return inject(mapContextKey, ref(undefined))
}

export function useMapStatus(): Ref<MapStatus> {
  return inject(mapStatusKey, ref<MapStatus>({ phase: 'loading' }))
}

export function useMapEventBridge(): Ref<MapEventBridge | undefined> {
  return inject(mapEventBridgeKey, ref(undefined))
}
