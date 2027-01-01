import type { LocateResult, MapError, MapFullscreenChangeEvent, MapLoadErrorSource, MapStatus, MapValue } from './types'

export const mapEmits = {
  'update:modelValue': (_value: MapValue | null) => true,
  change: (_value: MapValue | null, _fullValue: MapValue) => true,
  init: (_initialValue: MapValue, _completedValue: MapValue) => true,
  'status-change': (_status: MapStatus) => true,
  search: (_query: string) => true,
  'load-error': (_error: unknown, _source: MapLoadErrorSource) => true,
  click: (_payload: { lng: number; lat: number }) => true,
  'move-end': (_payload: { lng: number; lat: number }) => true,
  'zoom-end': (_payload: { zoom: number }) => true,
  'tiles-loaded': () => true,
  locate: (_payload: LocateResult) => true,
  'locate-error': (_error: MapError) => true,
  'fullscreen-change': (_payload: MapFullscreenChangeEvent) => true,
}

export const mapSelectEmits = {
  ...mapEmits,
  'update:open': (_open: boolean) => true,
  'open-change': (_open: boolean) => true,
  clear: () => true,
  focus: (_event: FocusEvent) => true,
  blur: (_event: FocusEvent) => true,
}

export type MapEmits = {
  [Event in keyof typeof mapEmits]: Parameters<(typeof mapEmits)[Event]>
}

export type MapSelectEmits = {
  [Event in keyof typeof mapSelectEmits]: Parameters<(typeof mapSelectEmits)[Event]>
}
