import { nextTick, ref } from 'vue'
import type { CoordinateSystem, LngLat, Locator, MapProvider, PoiItem, VendorId } from '@sparknest/map-core'
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, test, vi } from 'vitest'
import Form from '../../form/Form.vue'
import FormItem from '../../form/FormItem.vue'
import { createAdcodeResolver, Map, type MapInstance } from '../index'

export interface MockMapProviderOptions {
  vendor?: VendorId
  nativeCrs?: CoordinateSystem
  defaultCrs?: CoordinateSystem
  onLoad?: (signal?: AbortSignal) => Promise<void> | void
  search?: (keyword: string, options: { signal: AbortSignal }) => Promise<{ items: PoiItem[] }>
  resolvePoiDetail?: (poi: PoiItem, options: { signal: AbortSignal }) => Promise<PoiItem>
  reverseGeocode?: (pos: LngLat, options: { signal: AbortSignal }) => Promise<Record<string, any>>
  onSetCamera?: (opts: any) => void
}

export function createMockMapProvider(overrides: MockMapProviderOptions = {}) {
  let callbacks:
    | {
        onTilesLoaded: () => void
        onClick: (payload: { location: LngLat; pixel?: any; originalEvent?: unknown }) => void
        onMoveStart: (center: LngLat) => void
        onMoveEnd: (center: LngLat, zoom: number) => void
        onZoomEnd: (zoom: number, center: LngLat) => void
      }
    | undefined
  let currentCenter: LngLat = { lng: 116.397428, lat: 39.90923 }
  let currentZoom = 15
  let destroyed = false
  let lastInteraction: Record<string, any> | undefined
  let resizeCount = 0
  const markers: any[] = []
  const polylines: any[] = []
  const polygons: any[] = []
  const circles: any[] = []
  const infoWindows: any[] = []
  const nativeMap = { mock: true }

  const provider: MapProvider = {
    vendor: overrides.vendor ?? 'amap',
    nativeCrs: overrides.nativeCrs ?? 'gcj02',
    defaultCrs: overrides.defaultCrs ?? 'gcj02',
    capabilities: {
      pitch: false,
      rotation: false,
      nativeAdcode: false,
      domMarker: true,
      batchMarkerLayer: false,
      vectorCircle: true,
    },
    async load(signal) {
      await overrides.onLoad?.(signal)
    },
    createMapDriver(_container, init) {
      currentCenter = { ...init.center }
      currentZoom = init.zoom
      lastInteraction = {
        dragEnable: init.dragEnable,
        zoomEnable: init.zoomEnable,
        scrollWheelZoom: init.scrollWheelZoom,
        doubleClickZoom: init.doubleClickZoom,
        keyboardEnable: init.keyboardEnable,
      }
      return {
        bindEvents(cbs) {
          callbacks = cbs
          return () => {
            if (callbacks === cbs) {
              callbacks = undefined
            }
          }
        },
        getCamera: () => ({ center: { ...currentCenter }, zoom: currentZoom, pitch: 0, rotation: 0 }),
        setCamera(opts) {
          if (opts.center) {
            currentCenter = { ...opts.center }
          }
          if (opts.zoom !== undefined) {
            currentZoom = opts.zoom
          }
          overrides.onSetCamera?.(opts)
          callbacks?.onMoveEnd({ ...currentCenter }, currentZoom)
        },
        getBounds: () => ({
          southWest: { lng: currentCenter.lng - 0.01, lat: currentCenter.lat - 0.01 },
          northEast: { lng: currentCenter.lng + 0.01, lat: currentCenter.lat + 0.01 },
        }),
        fitBounds: () => {},
        resize: () => {
          resizeCount++
        },
        project: (ll) => ({ x: ll.lng, y: ll.lat }),
        unproject: (pt) => ({ lng: pt.x, lat: pt.y }),
        setInteraction: (opts) => {
          lastInteraction = { ...lastInteraction, ...opts }
        },
        createMarker(markerInit) {
          const item = { ...markerInit, removed: false }
          markers.push(item)
          return {
            update: (patch) => Object.assign(item, patch),
            remove: () => {
              item.removed = true
            },
            getNativeInstance: () => item,
          }
        },
        createPolyline(lineInit) {
          const item = { ...lineInit, removed: false }
          polylines.push(item)
          return {
            update: (patch) => Object.assign(item, patch),
            onClick: () => () => {},
            remove: () => {
              item.removed = true
            },
            getNativeInstance: () => item,
          }
        },
        createPolygon(polyInit) {
          const item = { ...polyInit, removed: false }
          polygons.push(item)
          return {
            update: (patch) => Object.assign(item, patch),
            onClick: () => () => {},
            remove: () => {
              item.removed = true
            },
            getNativeInstance: () => item,
          }
        },
        createCircle(circleInit) {
          const item = { ...circleInit, removed: false }
          circles.push(item)
          return {
            update: (patch) => Object.assign(item, patch),
            remove: () => {
              item.removed = true
            },
            getNativeInstance: () => item,
          }
        },
        createInfoWindow(iwInit) {
          const item = { ...iwInit, removed: false }
          infoWindows.push(item)
          return {
            open: () => {
              item.open = true
            },
            close: () => {
              item.open = false
            },
            update: (patch) => Object.assign(item, patch),
            remove: () => {
              item.removed = true
            },
            getNativeInstance: () => item,
          }
        },
        destroy: () => {
          destroyed = true
        },
        getNativeInstance: () => nativeMap,
      }
    },
    createServiceDriver: () => ({
      search: overrides.search
        ? async (kw, opts) => ({ page: 1, pageSize: 10, ...(await overrides.search!(kw, opts)) })
        : async (kw) => ({
            page: 1,
            pageSize: 10,
            items: [
              {
                id: `poi-${kw}`,
                name: `Result:${kw}`,
                address: `Addr:${kw}`,
                location: { lng: 121.47, lat: 31.23 },
              },
            ],
          }),
      resolvePoiDetail: overrides.resolvePoiDetail
        ? (poi, opts) => overrides.resolvePoiDetail!(poi, opts)
        : async (poi) => ({
            ...poi,
            location: poi.location ?? { lng: 151.2093, lat: -33.8688 },
            needsDetail: false,
          }),
      reverseGeocode: overrides.reverseGeocode
        ? (pos, opts) => overrides.reverseGeocode!(pos, opts)
        : async (pos) => ({
            address: `RGeo:${pos.lng},${pos.lat}`,
            name: 'MockPlace',
            province: 'Shanghai',
          }),
      destroy: () => {},
    }),
  }

  return {
    provider,
    markers,
    polylines,
    polygons,
    circles,
    infoWindows,
    isDestroyed: () => destroyed,
    getResizeCount: () => resizeCount,
    getLastInteraction: () => lastInteraction,
    getCurrentCenter: () => ({ ...currentCenter }),
    emitMoveEnd: (lng: number, lat: number, zoom = currentZoom) => {
      currentCenter = { lng, lat }
      currentZoom = zoom
      callbacks?.onMoveEnd({ lng, lat }, zoom)
    },
    emitZoomEnd: (zoom = currentZoom) => {
      currentZoom = zoom
      callbacks?.onZoomEnd(zoom, { ...currentCenter })
    },
    emitTilesLoaded: () => {
      callbacks?.onTilesLoaded()
    },
    emitClick: (lng: number, lat: number) => {
      callbacks?.onClick({ location: { lng, lat } })
    },
  }
}

describe('Map & Overlays with @sparknest/map-core v1.3', () => {
  test('initializes engine via provider, backfills missing fields silently, and updates on user moveEnd', async () => {
    const mock = createMockMapProvider()
    const model = ref<any>({ longitude: 116.4, latitude: 39.9 })
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Resolved ${lng},${lat}`,
      name: 'ResolvedName',
      province: 'Beijing',
    }))

    const wrapper = mount(Map, {
      props: {
        modelValue: model.value,
        'onUpdate:modelValue': (val: any) => {
          model.value = val
        },
        provider: mock.provider,
        geocoder,
        showName: true,
      },
    })

    await flushPromises()
    expect(geocoder).toHaveBeenCalledWith(116.4, 39.9, expect.objectContaining({ signal: expect.any(AbortSignal) }))
    expect(wrapper.find('.mp-map__poi-name').text()).toBe('ResolvedName')
    expect(model.value).toEqual({ longitude: 116.4, latitude: 39.9 })
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()
    expect(wrapper.emitted('init')?.[0]?.[1]).toMatchObject({
      longitude: 116.4,
      latitude: 39.9,
      address: 'Resolved 116.4,39.9',
      name: 'ResolvedName',
    })

    mock.emitMoveEnd(121.5, 31.2)
    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()
    expect(model.value).toMatchObject({
      longitude: 121.5,
      latitude: 31.2,
      address: 'Resolved 121.5,31.2',
      province: 'Beijing',
    })
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    expect(wrapper.emitted('change')).toHaveLength(1)

    wrapper.unmount()
    expect(mock.isDestroyed()).toBe(true)
  })

  test('ignores programmatic setCamera moveEnd while reacting to user moveEnd', async () => {
    const mock = createMockMapProvider()
    const mapRef = ref<MapInstance | null>(null)
    const model = ref<any>({ longitude: 116.4, latitude: 39.9, address: 'Start' })
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Addr ${lng},${lat}`,
    }))

    const wrapper = mount({
      setup() {
        return () => (
          <Map
            ref={mapRef}
            modelValue={model.value}
            onUpdate:modelValue={(v: any) => {
              model.value = v
            }}
            provider={mock.provider}
            geocoder={geocoder}
          />
        )
      },
    })

    await flushPromises()
    geocoder.mockClear()

    mapRef.value?.getMap()?.setCamera({ center: [120.5, 30.5], animate: false })
    await new Promise((r) => setTimeout(r, 220))
    await flushPromises()
    expect(geocoder).not.toHaveBeenCalled()
    expect(model.value).toEqual({ longitude: 116.4, latitude: 39.9, address: 'Start' })

    mock.emitMoveEnd(121.47, 31.23)
    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()
    expect(geocoder).toHaveBeenCalledTimes(1)
    expect(model.value).toMatchObject({ longitude: 121.47, latitude: 31.23, address: 'Addr 121.47,31.23' })

    wrapper.unmount()
  })

  test('confirms lng,lat candidate on click/Enter, awaits immutable resolvePoiDetail, closes dropdown on Escape/outside click, and keeps engine stable across inline array/object re-renders', async () => {
    const resolvePoiDetail = vi.fn(async (poi: PoiItem) => ({
      ...poi,
      location: { lng: 151.2093, lat: -33.8688 },
      needsDetail: false,
    }))
    const mock = createMockMapProvider({
      search: async (q) => ({
        items: [
          {
            id: 'sydney-1',
            name: `${q} Google Place`,
            address: `${q} Street`,
            needsDetail: true,
          },
        ],
      }),
      resolvePoiDetail,
    })
    const loadSpy = vi.spyOn(mock.provider, 'load')
    const model = ref<any>(null)
    const tick = ref(0)
    const onChange = vi.fn()

    const wrapper = mount({
      setup() {
        return () => (
          <div data-tick={tick.value}>
            <Map
              modelValue={model.value}
              onUpdate:modelValue={(v: any) => {
                model.value = v
              }}
              onChange={onChange}
              provider={mock.provider}
              plugins={['AMap.Scale']}
              loader={{ timeoutMs: 5000 }}
              searchDelay={0}
            />
          </div>
        )
      },
    })

    await flushPromises()
    expect(loadSpy).toHaveBeenCalledTimes(1)

    tick.value += 1
    await nextTick()
    await flushPromises()
    expect(loadSpy).toHaveBeenCalledTimes(1)
    expect(mock.isDestroyed()).toBe(false)

    const input = wrapper.find('input')
    await input.setValue('116.397, 39.908')
    await new Promise((r) => setTimeout(r, 15))
    await flushPromises()
    expect(model.value).toBeNull()
    expect(onChange).not.toHaveBeenCalled()
    expect(wrapper.findAll('.mp-map__search-item')).toHaveLength(1)

    await wrapper.find('.mp-map__search').trigger('keydown', { key: 'Escape' })
    await nextTick()
    expect(wrapper.find('.mp-map__search-dropdown').exists()).toBe(false)
    expect(model.value).toBeNull()

    await input.setValue('120.15, 30.28')
    await new Promise((r) => setTimeout(r, 15))
    await flushPromises()
    await wrapper.find('.mp-map__search').trigger('keydown', { key: 'Enter' })
    await flushPromises()
    expect(model.value).toMatchObject({ longitude: 120.15, latitude: 30.28 })
    expect(onChange).toHaveBeenCalledTimes(1)

    await input.setValue('Sydney')
    await new Promise((r) => setTimeout(r, 15))
    await flushPromises()
    expect(wrapper.find('.mp-map__search-dropdown').exists()).toBe(true)

    document.dispatchEvent(new Event('pointerdown'))
    await nextTick()
    expect(wrapper.find('.mp-map__search-dropdown').exists()).toBe(false)

    await input.trigger('focus')
    await nextTick()
    expect(wrapper.find('.mp-map__search-dropdown').exists()).toBe(true)
    await wrapper.find('.mp-map__search-item').trigger('click')
    await flushPromises()
    expect(resolvePoiDetail).toHaveBeenCalledTimes(1)
    expect(model.value).toMatchObject({
      longitude: 151.2093,
      latitude: -33.8688,
      name: 'Sydney Google Place',
    })

    wrapper.unmount()
  })

  test('supports custom async search loader with AbortSignal', async () => {
    vi.useFakeTimers()
    try {
      const model = ref<any>({})
      const search = vi.fn(async (query: string) => [
        { name: `${query} Hub`, address: `${query} Road`, longitude: 120.15, latitude: 30.27, province: 'Zhejiang' },
      ])

      const wrapper = mount(Map, {
        props: {
          modelValue: model.value,
          'onUpdate:modelValue': (v: any) => {
            model.value = v
          },
          search,
          searchDelay: 50,
        },
      })

      const input = wrapper.find('input')
      await input.setValue('WestLake')
      vi.advanceTimersByTime(60)
      await flushPromises()

      expect(search).toHaveBeenCalledTimes(1)
      const items = wrapper.findAll('.mp-map__search-item')
      expect(items).toHaveLength(1)
      await items[0].trigger('click')
      await flushPromises()

      expect(model.value).toMatchObject({
        longitude: 120.15,
        latitude: 30.27,
        name: 'WestLake Hub',
        province: 'Zhejiang',
      })
      wrapper.unmount()
    } finally {
      vi.useRealTimers()
    }
  })

  test('renders error fallback and retries when provider.load rejects', async () => {
    let shouldFail = true
    const mock = createMockMapProvider({
      onLoad: async () => {
        if (shouldFail) {
          throw new Error('Network blocked')
        }
      },
    })
    const onLoadError = vi.fn()

    const wrapper = mount(Map, {
      props: {
        provider: mock.provider,
        'onLoad-error': onLoadError,
      },
    })

    await flushPromises()
    expect(onLoadError).toHaveBeenCalledWith(expect.any(Error), 'sdk')
    expect(wrapper.find('.mp-map__fallback').exists()).toBe(true)

    shouldFail = false
    await wrapper.find('.mp-map__fallback button').trigger('click')
    await flushPromises()
    expect(wrapper.find('.mp-map__fallback').exists()).toBe(false)
    wrapper.unmount()
  })

  test('exposes v1.3 CoreMapInstance via getMap() (no getContext) for tuple-based overlays', async () => {
    const mock = createMockMapProvider()
    const mapRef = ref<MapInstance | null>(null)
    const onMoveEnd = vi.fn()
    const onZoomEnd = vi.fn()
    const onTilesLoaded = vi.fn()
    let marker: { remove: () => void } | null = null

    const wrapper = mount({
      setup() {
        return () => (
          <Map
            ref={mapRef}
            vendor="amap"
            provider={mock.provider}
            onMove-end={onMoveEnd}
            onZoom-end={onZoomEnd}
            onTiles-loaded={onTilesLoaded}
            onStatus-change={(status: any) => {
              if (status.phase !== 'ready') {
                return
              }
              const map = mapRef.value?.getMap()
              if (!map) {
                return
              }
              marker = map.addMarker({
                position: [116.4, 39.9],
                label: 'Start',
              })
            }}
          />
        )
      },
    })

    await flushPromises()
    await nextTick()

    expect((mapRef.value as any)?.getContext).toBeUndefined()
    expect(mapRef.value?.getMap()).toBeTruthy()
    expect(mock.markers).toHaveLength(1)
    expect(mock.markers[0].removed).toBe(false)

    mock.emitMoveEnd(121.5, 31.2)
    mock.emitZoomEnd(16)
    mock.emitTilesLoaded()
    await flushPromises()

    expect(onMoveEnd).toHaveBeenCalledTimes(1)
    expect(onZoomEnd).toHaveBeenCalledTimes(1)
    expect(onTilesLoaded).toHaveBeenCalledTimes(1)

    ;(marker as { remove: () => void } | null)?.remove()
    expect(mock.markers[0].removed).toBe(true)
    wrapper.unmount()
    expect(mock.isDestroyed()).toBe(true)
  })

  test('fills missing adcode via adcodeResolver and updates controls/interaction reactively on disabled/readonly', async () => {
    const mock = createMockMapProvider({ vendor: 'qqmap', nativeCrs: 'bd09' })
    const adcodeResolver = createAdcodeResolver([
      {
        value: '110000',
        label: '北京市',
        children: [{ value: '110108', label: '海淀区' }],
      },
    ])
    const model = ref<any>({ lng: 116.307, lat: 39.984 })
    const disabled = ref(false)
    const readonly = ref(false)

    const wrapper = mount({
      setup() {
        return () => (
          <Map
            modelValue={model.value}
            onUpdate:modelValue={(v: any) => {
              model.value = v
            }}
            vendor="qqmap"
            apiKey="demo-qq-key"
            serviceHost="https://proxy.example.com/_AMapService"
            mapId="CUSTOM_MAP_ID"
            coordinateType="bd09"
            language="zh-CN"
            region="CN"
            disabled={disabled.value}
            readonly={readonly.value}
            adcodeResolver={adcodeResolver}
            provider={mock.provider}
            fields={['longitude', 'latitude', 'address', 'adcode']}
            fieldNames={{ longitude: 'lng', latitude: 'lat', address: 'addr' }}
            geocoder={async () => ({
              province: '北京市',
              city: '北京市',
              address: '北京市海淀区北四环西路66号',
            })}
          />
        )
      },
    })

    await flushPromises()
    expect(mock.getLastInteraction()?.dragEnable).toBe(true)

    readonly.value = true
    await nextTick()
    expect(mock.getLastInteraction()?.dragEnable).toBe(true)

    disabled.value = true
    await nextTick()
    expect(mock.getLastInteraction()?.dragEnable).toBe(false)
    expect(mock.getLastInteraction()?.zoomEnable).toBe(false)

    disabled.value = false
    readonly.value = false
    await nextTick()
    expect(mock.getLastInteraction()?.dragEnable).toBe(true)

    mock.emitMoveEnd(116.31, 39.98)
    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()
    expect(model.value).toMatchObject({
      lng: 116.31,
      lat: 39.98,
      addr: '北京市海淀区北四环西路66号',
      adcode: '110108',
    })
    wrapper.unmount()
  })

  test('supports pluggable locator, converts WGS-84 to vendor CRS, resolves direct lng,lat search via geocoder, and ignores inline center array identity churn', async () => {
    const mock = createMockMapProvider()
    const customLocator: Locator = vi.fn(async () => ({
      lng: 116.397428,
      lat: 39.90923,
      coordinateType: 'wgs84' as const,
    }))
    const model = ref<any>(null)
    const tick = ref(0)
    const mapRef = ref<MapInstance | null>(null)
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      name: `GeoName ${lng.toFixed(2)},${lat.toFixed(2)}`,
      address: `GeoAddr ${lng.toFixed(2)},${lat.toFixed(2)}`,
    }))

    const wrapper = mount({
      setup() {
        return () => (
          <div data-tick={tick.value}>
            <Map
              ref={mapRef}
              vendor="amap"
              center={[116.4, 39.9]}
              modelValue={model.value}
              onUpdate:modelValue={(v: any) => {
                model.value = v
              }}
              provider={mock.provider}
              locator={customLocator}
              geocoder={geocoder}
              searchDelay={0}
            />
          </div>
        )
      },
    })

    await flushPromises()
    mock.emitMoveEnd(121.47, 31.23)
    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()

    tick.value += 1
    await nextTick()
    await flushPromises()
    expect(mapRef.value?.getMap()?.getCamera().center.lng).toBeCloseTo(121.47, 5)

    const input = wrapper.find('input')
    await input.setValue('120.15, 30.28')
    await new Promise((r) => setTimeout(r, 15))
    await flushPromises()
    await wrapper.find('.mp-map__search').trigger('keydown', { key: 'Enter' })
    await flushPromises()
    expect(model.value).toMatchObject({
      longitude: 120.15,
      latitude: 30.28,
      name: 'GeoName 120.15,30.28',
      address: 'GeoAddr 120.15,30.28',
    })

    await mapRef.value?.locate()
    await flushPromises()
    expect(customLocator).toHaveBeenCalledTimes(1)
    expect(model.value.longitude).not.toBeCloseTo(116.397428, 4)
    expect(Math.abs(model.value.longitude - 116.4038)).toBeLessThan(0.01)

    wrapper.unmount()
  })

  test('keeps search input interactive inside Form while qqmapgl initializes, replays typed query on ready, and emits search errors once', async () => {
    let resolveLoad!: () => void
    const searchSpy = vi.fn(async (q: string) => {
      if (q === 'fail') {
        throw new Error('WebServiceAPI denied')
      }
      return {
        items: [{ id: `qq-${q}`, name: `QQGL:${q}`, address: `Addr:${q}`, location: { lng: 116.4, lat: 39.9 } }],
      }
    })
    const mock = createMockMapProvider({
      vendor: 'qqmapgl',
      onLoad: () =>
        new Promise<void>((resolve) => {
          resolveLoad = resolve
        }),
      search: searchSpy,
    })

    const onLoadError = vi.fn()
    const formModel = { loc: null }
    const wrapper = mount({
      setup() {
        return () => (
          <Form model={formModel}>
            <FormItem field="loc" label="Location">
              <Map vendor="qqmapgl" provider={mock.provider} searchDelay={0} onLoad-error={onLoadError} />
            </FormItem>
          </Form>
        )
      },
    })

    await nextTick()
    const input = wrapper.find('.mp-map__search input')
    expect(input.exists()).toBe(true)
    expect(input.attributes('disabled')).toBeUndefined()

    await input.setValue('故宫')
    resolveLoad()
    await flushPromises()
    await nextTick()

    expect(searchSpy).toHaveBeenCalledWith('故宫', expect.objectContaining({ signal: expect.any(AbortSignal) }))
    expect(wrapper.findAll('.mp-map__search-item')).toHaveLength(1)

    await input.setValue('fail')
    await new Promise((r) => setTimeout(r, 15))
    await flushPromises()
    expect(onLoadError).toHaveBeenCalledTimes(1)

    wrapper.unmount()
  })

  test('reactively updates already-mounted Map instances when Map.setPropsDefaults is called at runtime', async () => {
    const mock = createMockMapProvider({ vendor: 'qqmapgl' })
    const statuses: string[] = []
    const wrapper = mount(Map, {
      props: {
        onStatusChange: (s: { phase: string }) => statuses.push(s.phase),
      },
    })
    await flushPromises()
    expect(wrapper.find('.mp-map--local').exists()).toBe(true)

    try {
      Map.setPropsDefaults({
        vendor: 'qqmapgl',
        apiKey: 'demo-live-key',
        provider: mock.provider,
      })
      await flushPromises()
      await nextTick()
      expect(wrapper.find('.mp-map--local').exists()).toBe(false)
      expect(statuses).toContain('ready')
    } finally {
      Map.setPropsDefaults({
        vendor: 'amap',
        apiKey: undefined,
        provider: undefined,
      })
      wrapper.unmount()
    }
  })

  test('shows placeholder text and skips init geocoding when no location is selected', async () => {
    const mock = createMockMapProvider()
    const model = ref<any>(null)
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Addr ${lng},${lat}`,
    }))

    const wrapper = mount({
      setup() {
        return () => (
          <Map
            modelValue={model.value}
            onUpdate:modelValue={(v: any) => {
              model.value = v
            }}
            provider={mock.provider}
            geocoder={geocoder}
            showEditButton
          />
        )
      },
    })

    await flushPromises()
    expect(geocoder).not.toHaveBeenCalled()
    expect(wrapper.find('.mp-map__poi-address').text()).toBe('请选择')
    expect(wrapper.find('.mp-map__poi-edit-button').exists()).toBe(false)

    mock.emitMoveEnd(120.2, 30.3)
    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()
    expect(wrapper.find('.mp-map__poi-address').text()).toBe('Addr 120.2,30.3')
    expect(wrapper.find('.mp-map__poi-edit-button').exists()).toBe(true)

    model.value = null
    await nextTick()
    expect(wrapper.find('.mp-map__poi-address').text()).toBe('请选择')
    expect(wrapper.find('.mp-map__poi-edit-button').exists()).toBe(false)

    wrapper.unmount()
  })

  test('coalesces rapid moveEnd bursts into a single trailing geocode request while emitting all move-end events', async () => {
    const mock = createMockMapProvider()
    const model = ref<any>({ longitude: 116.4, latitude: 39.9, address: 'Start' })
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Addr ${lng},${lat}`,
    }))

    const wrapper = mount(Map, {
      props: {
        modelValue: model.value,
        'onUpdate:modelValue': (val: any) => {
          model.value = val
        },
        provider: mock.provider,
        geocoder,
      },
    })

    await flushPromises()
    geocoder.mockClear()

    mock.emitMoveEnd(120.1, 30.1)
    mock.emitMoveEnd(120.2, 30.2)
    mock.emitMoveEnd(120.3, 30.3)
    mock.emitMoveEnd(120.4, 30.4)
    await flushPromises()

    expect(wrapper.emitted('move-end')).toHaveLength(4)
    expect(geocoder).not.toHaveBeenCalled()

    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()

    expect(geocoder).toHaveBeenCalledTimes(1)
    expect(geocoder).toHaveBeenCalledWith(120.4, 30.4, expect.objectContaining({ signal: expect.any(AbortSignal) }))
    expect(model.value).toMatchObject({ longitude: 120.4, latitude: 30.4, address: 'Addr 120.4,30.4' })

    wrapper.unmount()
  })

  test('cancels pending moveEnd geocode when locate fires immediately after user moveEnd', async () => {
    const mock = createMockMapProvider()
    const mapRef = ref<MapInstance | null>(null)
    const model = ref<any>({ longitude: 116.4, latitude: 39.9, address: 'Start' })
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Locate ${lng},${lat}`,
    }))
    const locator: Locator = async () => ({ lng: 121.47, lat: 31.23, coordinateType: 'gcj02' })

    const wrapper = mount({
      setup() {
        return () => (
          <Map
            ref={mapRef}
            modelValue={model.value}
            onUpdate:modelValue={(val: any) => {
              model.value = val
            }}
            provider={mock.provider}
            locator={locator}
            geocoder={geocoder}
          />
        )
      },
    })

    await flushPromises()
    geocoder.mockClear()

    mock.emitMoveEnd(121.47, 31.23)
    await mapRef.value?.locate()
    await new Promise((r) => setTimeout(r, 160))
    await flushPromises()

    expect(geocoder).toHaveBeenCalledTimes(1)
    expect(geocoder).toHaveBeenCalledWith(121.47, 31.23, expect.objectContaining({ signal: expect.any(AbortSignal) }))

    wrapper.unmount()
  })

  test('keeps programmatic guard active after ResizeObserver autoResize so delayed moveEnd does not trigger geocode', async () => {
    const origRO = globalThis.ResizeObserver
    let resizeCallback: ResizeObserverCallback | undefined
    globalThis.ResizeObserver = class {
      constructor(cb: ResizeObserverCallback) {
        resizeCallback = cb
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver

    try {
      const mock = createMockMapProvider()
      const model = ref<any>({ longitude: 116.4, latitude: 39.9, address: 'Start' })
      const geocoder = vi.fn(async (lng: number, lat: number) => ({
        address: `Resized ${lng},${lat}`,
      }))

      const wrapper = mount(Map, {
        props: {
          modelValue: model.value,
          'onUpdate:modelValue': (val: any) => {
            model.value = val
          },
          provider: mock.provider,
          geocoder,
        },
      })

      await flushPromises()
      geocoder.mockClear()

      resizeCallback?.([{ contentRect: { width: 640, height: 320 } } as ResizeObserverEntry], {} as ResizeObserver)
      await new Promise((r) => setTimeout(r, 40))
      mock.emitMoveEnd(116.42, 39.92)
      await new Promise((r) => setTimeout(r, 160))
      await flushPromises()

      expect(mock.getResizeCount()).toBeGreaterThanOrEqual(1)
      expect(geocoder).not.toHaveBeenCalled()
      expect(model.value).toEqual({ longitude: 116.4, latitude: 39.9, address: 'Start' })

      wrapper.unmount()
    } finally {
      globalThis.ResizeObserver = origRO
    }
  })
})
