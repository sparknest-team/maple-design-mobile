/**
 * 共享值模型（与 Cedar useSetValueWithAlias 逻辑对齐的纯函数版本）。
 * 不含 Vue Ref 依赖——纯输入输出，两端可复用。
 */
import type { PoiKey } from './props'

export const DEFAULT_POI_SCOPE: PoiKey[] = [
  'longitude',
  'latitude',
  'address',
  'name',
  'province',
  'city',
  'adcode',
  'countryCode',
  'country',
]

export const DEFAULT_POI_ALIAS: Record<PoiKey, string> = {
  longitude: 'longitude',
  latitude: 'latitude',
  address: 'address',
  name: 'name',
  province: 'province',
  adcode: 'adcode',
  countryCode: 'countryCode',
  city: 'city',
  country: 'country',
}

/** 按 scope + alias 从 origin 中抽取字段 */
export function dataToScope({
  origin,
  scope,
  alias,
}: {
  origin: Record<string, unknown> | undefined
  scope: PoiKey[]
  alias: Record<PoiKey, string>
}): Record<string, unknown> {
  const result: Record<string, unknown> = {}
  scope.forEach((key) => {
    result[alias[key]] = origin ? origin[alias[key]] : undefined
  })
  return result
}

/** 按别名转换数据（只保留有值的字段） */
export function realTransformAlias(
  data: Record<string, unknown> | undefined,
  aliasMap: Partial<Record<PoiKey, string>>,
): Record<string, unknown> {
  if (typeof data === 'undefined') {
    return {}
  }
  const result: Record<string, unknown> = {}
  Object.entries(aliasMap).forEach(([realKey, aliasKey]) => {
    if (aliasKey && data[realKey] !== undefined && data[realKey] !== null && data[realKey] !== '') {
      result[aliasKey] = data[realKey]
    }
  })
  return result
}

/** 将 origin 中 scope 内的字段写入 target（跳过 exclude） */
export function setValueWithAlias({
  target,
  origin,
  scope,
  alias,
  exclude = [],
}: {
  target: Record<string, unknown>
  origin: Record<string, unknown>
  scope: PoiKey[]
  alias: Record<PoiKey, string>
  exclude?: PoiKey[]
}): void {
  Object.entries(alias).forEach(([realKey, aliasKey]) => {
    if (scope.includes(realKey as PoiKey) && !exclude.includes(realKey as PoiKey)) {
      target[aliasKey] = origin[aliasKey]
    }
  })
}
