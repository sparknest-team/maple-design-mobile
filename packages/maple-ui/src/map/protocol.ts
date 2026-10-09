/**
 * Maple Map 组件协议层（与 Cedar 共享的注入协议）。
 * Symbol 注册表全局唯一——同一页面混用 Cedar/Maple 组件时不会冲突。
 */
import type { InjectionKey, Ref } from 'vue'
import type { IMap, MapContext, MapEventBridge } from '@nexivo/map-core'

// ---- 状态协议 ----
export type MapPhase = 'loading' | 'ready' | 'error'
export interface MapStatus {
  phase: MapPhase
  error?: Error
  duration?: number
}

// ---- 注入 Symbol ----
export const mapKey: InjectionKey<Ref<IMap | undefined>> = Symbol('map-instance')
export const mapContextKey: InjectionKey<Ref<MapContext | undefined>> = Symbol('map-context')
export const mapStatusKey: InjectionKey<Ref<MapStatus>> = Symbol('map-status')
export const mapEventBridgeKey: InjectionKey<Ref<MapEventBridge | undefined>> = Symbol('map-event-bridge')
export type LngLatFactory = (lng: number, lat: number) => any
export const lngLatFactoryKey: InjectionKey<LngLatFactory> = Symbol('map-lnglat-factory')

// ---- 事件表 ----
export const MAP_EVENTS = ['click', 'moveend', 'zoomend', 'tilesloaded'] as const
export type MapEventName = (typeof MAP_EVENTS)[number]
export type MapProviderConfig = { key?: string; securityJsCode?: string; vendor?: string; plugins?: string[] }
