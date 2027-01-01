import { describe, expect, test } from 'vitest'
import { diffCamera, serializeEngineConfig } from '../core/config'
import {
  buildClearedMapValue,
  composeCommittedValue,
  dataToScope,
  DEFAULT_POI_ALIAS,
  DEFAULT_POI_SCOPE,
  hasValidCoordinate,
  isMapValueEmpty,
  parseLngLatQuery,
  poiFields,
  readCoordinates,
  resolvePoiAlias,
  transformPoiToAlias,
} from '../core/value-model'

describe('Map value model & camera contracts', () => {
  test('includes all 9 standard POI fields including province', () => {
    expect(poiFields).toHaveLength(9)
    expect(DEFAULT_POI_SCOPE).toContain('province')
  })

  test('treats 0 as a valid coordinate and rejects empty/NaN values', () => {
    expect(hasValidCoordinate(0)).toBe(true)
    expect(hasValidCoordinate('0')).toBe(true)
    expect(hasValidCoordinate('')).toBe(false)
    expect(hasValidCoordinate(null)).toBe(false)
    expect(hasValidCoordinate(undefined)).toBe(false)
    expect(hasValidCoordinate(Number.NaN)).toBe(false)
    expect(readCoordinates({ longitude: 0, latitude: 0 }, DEFAULT_POI_ALIAS)).toEqual([0, 0])
  })

  test('maps aliases round-trip and preserves unrelated business fields on commit', () => {
    const alias = resolvePoiAlias({
      longitude: 'lng',
      latitude: 'lat',
      address: 'addr',
      name: 'poiName',
      province: 'prov',
    })
    const scoped = dataToScope({
      origin: { lng: 116.4, lat: 39.9, addr: 'A', poiName: 'N', prov: 'Beijing' },
      scope: ['longitude', 'latitude', 'address', 'name', 'province'],
      alias,
    })
    expect(scoped).toEqual({
      lng: 116.4,
      lat: 39.9,
      addr: 'A',
      poiName: 'N',
      prov: 'Beijing',
    })

    const committed = composeCommittedValue({
      previous: { id: 'biz-1', lng: 100, lat: 20 },
      draft: { lng: 121.47, lat: 31.23, addr: 'Shanghai', poiName: 'Bund', prov: 'Shanghai' },
      scope: ['longitude', 'latitude', 'address', 'name', 'province'],
      alias,
    })
    expect(committed.value).toEqual({
      id: 'biz-1',
      lng: 121.47,
      lat: 31.23,
      addr: 'Shanghai',
      poiName: 'Bund',
      prov: 'Shanghai',
    })
  })

  test('transforms vendor/rgeo fields including province, poi, area_code, country_code', () => {
    const transformed = transformPoiToAlias(
      {
        longitude: 120.15,
        latitude: 30.27,
        address: 'West Lake',
        poi: 'Scenic Spot',
        province: 'Zhejiang',
        city: 'Hangzhou',
        area_code: '330106',
        country_code: 'CN',
        country: 'China',
      },
      DEFAULT_POI_ALIAS,
    )
    expect(transformed).toEqual({
      longitude: 120.15,
      latitude: 30.27,
      address: 'West Lake',
      name: 'Scenic Spot',
      province: 'Zhejiang',
      city: 'Hangzhou',
      adcode: '330106',
      countryCode: 'CN',
      country: 'China',
    })
  })

  test('clears scoped fields while retaining non-map properties', () => {
    const cleared = buildClearedMapValue(
      { id: 'row-1', longitude: 116.4, latitude: 39.9, address: 'Beijing' },
      ['longitude', 'latitude', 'address'],
      DEFAULT_POI_ALIAS,
    )
    expect(cleared).toEqual({
      id: 'row-1',
      longitude: undefined,
      latitude: undefined,
      address: undefined,
    })
    expect(isMapValueEmpty(cleared, DEFAULT_POI_ALIAS)).toBe(true)
  })

  test('parses valid positive, negative, and zero lng,lat queries', () => {
    expect(parseLngLatQuery('116.397, 39.908')).toEqual([116.397, 39.908])
    expect(parseLngLatQuery('-122.4194,37.7749')).toEqual([-122.4194, 37.7749])
    expect(parseLngLatQuery('0, 0')).toEqual([0, 0])
    expect(parseLngLatQuery('200, 95')).toBeUndefined()
    expect(parseLngLatQuery('West Lake')).toBeUndefined()
  })

  test('diffCamera ignores sub-epsilon floating point drift', () => {
    expect(diffCamera({ center: [116.4, 39.9], zoom: 15 }, { lng: 116.4000001, lat: 39.9, zoom: 15 }).needsMove).toBe(
      false,
    )
    expect(diffCamera({ center: [121.47, 31.23], zoom: 12 }, { lng: 116.4, lat: 39.9, zoom: 15 })).toEqual({
      needsMove: true,
      center: { lng: 121.47, lat: 31.23 },
      zoom: 12,
    })
  })

  test('serializeEngineConfig keeps stable value signature for qqmapgl and inline plugins/loader literals', () => {
    const sig1 = serializeEngineConfig({
      vendor: 'qqmapgl',
      apiKey: 'K1',
      plugins: ['visualization', 'visualization', ' service '],
      loader: { timeoutMs: 12000, retries: 2 },
    })
    const sig2 = serializeEngineConfig({
      vendor: 'qqmapgl',
      apiKey: 'K1',
      plugins: ['visualization', 'service'],
      loader: { retries: 2, timeoutMs: 12000 },
    })
    expect(sig1).toBe(sig2)
  })
})
