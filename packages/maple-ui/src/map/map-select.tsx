/**
 * MpMapSelect：移动端弹层选点表单器。
 * 逻辑与 Cedar MapSelect 共享（纯 emit + vendor + search/geocoder 对象化），
 * UI：BottomSheet（底部滑出）+ 全宽搜索 + 44px 触摸目标 + 安全区适配。
 */
import { computed, defineComponent, h, onUnmounted, provide, ref, toRaw, watch } from 'vue'
import { createMapContext } from '@nexivo/map-core'
import type { ISearchService, MapContext } from '@nexivo/map-core'
import Button from '../button'
import Input from '../input'
import { t } from '../locale'
import Popup from '../popup'
import { createNamespace, withInstall } from '../utils/components'
import { mapSelectProps, type PoiKey } from './props'
import { mapContextKey, mapKey as mapInstanceKey, mapStatusKey, type MapStatus } from './protocol'
import { dataToScope, DEFAULT_POI_ALIAS, DEFAULT_POI_SCOPE, realTransformAlias, setValueWithAlias } from './value-model'

const { name } = createNamespace('map-select')

const VENDOR_KEYS: Record<string, string> = {
  amap: 'NTVmNTk0ZjU3MjYzYWEwZDE2MTRiZDIyMTYwYjJhZmI=',
  qqmap: 'U1g0QlotWVI1S0QtWVNaNFItUE9EQTItUDZEWjMtNTNCMlQ=',
  google: 'QUl6YVN5QWJHMFA2T2tObldrQzJaZkVoQ01welhqcUIzWU9ob1N3',
}

function atobSafe(s: string): string {
  try {
    return atob(s)
  } catch {
    return s
  }
}

const _MapSelect = defineComponent({
  name,

  props: mapSelectProps,

  emits: ['update:modelValue', 'change', 'clear', 'init', 'geocoding', 'geocoded'],

  setup(props, { emit }) {
    // ---- 值模型 ----
    const value_ = ref<Record<string, any>>({})
    const address = ref('')
    const show = ref(false)
    const isLoading = ref(false)
    const confirmDisabled = ref(false)
    const isInited = ref(false)
    const searchVal = ref('')
    const searchRes = ref<{ list: any[] }>({ list: [] })

    const valueKeyAlias = computed(
      () =>
        ({
          ...DEFAULT_POI_ALIAS,
          ...props.valueKeyAlias,
        }) as Record<PoiKey, string>,
    )
    const valueKeyScope = computed(() => [...(props.valueKeyScope ?? DEFAULT_POI_SCOPE)])

    // ---- 引擎 ----
    let ctx: MapContext | undefined
    let service: ISearchService | undefined
    let map: any
    const containerRef = ref<HTMLElement>()
    const mapStatus = ref<MapStatus>({ phase: 'loading' })
    let isUnmounted = false
    let engineLoadFailed = false

    provide(mapStatusKey, mapStatus)

    // ---- 纯 emit v-model ----
    function updateModelValue() {
      const data = dataToScope({ origin: value_.value, scope: valueKeyScope.value, alias: valueKeyAlias.value })
      emit('update:modelValue', data)
      emit('change', data, toRaw(value_.value))
    }

    // ---- 引擎初始化（弹层打开时才加载 SDK）----
    async function initEngine() {
      if (engineLoadFailed || ctx || isUnmounted || !containerRef.value) {
        return
      }
      mapStatus.value = { phase: 'loading' }
      const vendorKey = atobSafe(VENDOR_KEYS[props.vendor] ?? VENDOR_KEYS.amap)
      try {
        ctx = await createMapContext({
          vendor: props.vendor,
          key: props.mapKey ?? vendorKey,
          securityJsCode: props.securityJsCode,
        })
      } catch (error) {
        console.warn('[mp-map] engine unavailable:', error)
        engineLoadFailed = true
        isInited.value = true
        mapStatus.value = { phase: 'error', error: error as Error }
        return
      }
      if (isUnmounted || !containerRef.value) {
        return
      }

      map = new ctx.Map({
        zoom: 15,
        center: new ctx.LngLat(
          value_.value?.[valueKeyAlias.value.longitude] ?? 116.307503,
          value_.value?.[valueKeyAlias.value.latitude] ?? 39.984104,
        ),
        container: containerRef.value,
        zoomEnable: true,
      })
      provide(mapInstanceKey, ref(map))
      provide(mapContextKey, ref(ctx))

      service = ctx.createSearchService({
        map,
        geocoder: { handler: (props.geocoder?.handler ?? (async () => ({}))) as any },
        complete: (results: any, status: string) => {
          if (status === 'success') {
            searchRes.value = results
          } else {
            searchRes.value.list = []
          }
          isInited.value = true
        },
      })

      // moveend 逆地理
      map.on(
        'moveend',
        async () => {
          if (isUnmounted || !map || !service) {
            return
          }
          const center = map.getCenter()
          const lng = center?.getLng()
          const lat = center?.getLat()
          if (typeof lng !== 'number' || typeof lat !== 'number') {
            return
          }
          if (value_.value?.[valueKeyAlias.value.longitude] === lng) {
            return
          }
          isLoading.value = true
          emit('geocoding')
          try {
            const res = await service.geocoder(lng, lat)
            if (isUnmounted) {
              return
            }
            const data = realTransformAlias(res as any, valueKeyAlias.value) as Record<string, any>
            data[valueKeyAlias.value.longitude] = lng
            data[valueKeyAlias.value.latitude] = lat
            value_.value = data
            updateModelValue()
          } catch (e) {
            console.warn('[mp-map] reverse geocode failed:', e)
          } finally {
            isLoading.value = false
            emit('geocoded')
          }
        },
        null,
      )

      mapStatus.value = { phase: 'ready' }
    }

    // ---- 搜索 ----
    let searchTimer: ReturnType<typeof setTimeout> | undefined
    const handleSearch = (val: string) => {
      if (!val || isUnmounted) {
        return
      }
      if (searchTimer) {
        clearTimeout(searchTimer)
      }
      searchTimer = setTimeout(() => {
        if (isUnmounted) {
          return
        }
        service?.search(val)
      }, 300)
    }

    // ---- 选点 ----
    async function selectPoi(item: any) {
      if (!service) {
        return
      }
      value_.value = realTransformAlias(item, valueKeyAlias.value) as Record<string, any>
      if (typeof value_.value[valueKeyAlias.value.longitude] === 'number') {
        try {
          const res = await service.geocoder(
            value_.value[valueKeyAlias.value.longitude],
            value_.value[valueKeyAlias.value.latitude],
          )
          setValueWithAlias({
            target: value_.value,
            origin: realTransformAlias(res as any, valueKeyAlias.value) as Record<string, any>,
            scope: valueKeyScope.value,
            exclude: ['address', 'name', 'longitude', 'latitude'],
            alias: valueKeyAlias.value,
          })
        } catch {
          /* 逆地理失败不阻塞选点 */
        }
      }
      updateModelValue()
      if (map && ctx && typeof value_.value[valueKeyAlias.value.longitude] === 'number') {
        map.setCenter(
          new ctx.LngLat(value_.value[valueKeyAlias.value.longitude], value_.value[valueKeyAlias.value.latitude]),
        )
      }
    }

    // ---- 交互 ----
    const openSheet = () => {
      if (props.disabled || isLoading.value) {
        return
      }
      if (props.modelValue) {
        value_.value = { ...props.modelValue }
      }
      show.value = true
    }

    const handleConfirm = () => {
      show.value = false
      updateModelValue()
    }

    const handleClear = (e: Event) => {
      e.stopPropagation()
      const data: Record<string, unknown> = {}
      valueKeyScope.value.forEach((key) => {
        data[valueKeyAlias.value[key]] = undefined
      })
      value_.value = data
      address.value = ''
      emit('update:modelValue', data)
      emit('clear')
    }

    // ---- 外部联动 ----
    watch(
      () => props.modelValue,
      (v) => {
        value_.value = v ? { ...v } : {}
        address.value = v?.[valueKeyAlias.value.address] ?? ''
      },
      { immediate: true, deep: true },
    )

    // 弹层打开 → 初始化引擎
    watch(show, (open) => {
      if (open) {
        requestAnimationFrame(() => {
          initEngine()
        })
      }
    })

    onUnmounted(() => {
      isUnmounted = true
      if (searchTimer) {
        clearTimeout(searchTimer)
      }
      try {
        ;(service as any)?.destroy?.()
      } catch {
        /* */
      }
      try {
        ;(map as any)?.destroy?.()
      } catch {
        /* */
      }
      map = undefined
      service = undefined
      ctx = undefined
    })

    return () => (
      <>
        <div class="mp-map-select" onClick={openSheet}>
          <Input
            modelValue={address.value}
            placeholder={t('common.placeholderSelect') as string}
            clearable={props.clearable}
            disabled={props.disabled}
            readonly
            onClear={handleClear}
          />
        </div>
        <Popup
          open={show.value}
          {...{
            'onUpdate:open': (v: boolean) => {
              show.value = v
            },
          }}
          placement="bottom"
          class="mp-map-select-sheet"
          style={{ height: (props.mapStyle as any)?.height ?? '60vh' }}
        >
          <div class="mp-map-select-sheet__header">
            <span class="mp-map-select-sheet__title">{t('map.title') as string}</span>
            <Button size="sm" status="primary" disabled={confirmDisabled.value} onClick={handleConfirm}>
              {t('map.confirm') as string}
            </Button>
          </div>
          <div class="mp-map-select-sheet__body">
            <div class="mp-map-select-search">
              <Input
                modelValue={searchVal.value}
                {...{
                  'onUpdate:modelValue': (v: string) => {
                    searchVal.value = v
                    handleSearch(v)
                  },
                }}
                placeholder={t('map.searchPlaceholder') as string}
                clearable
              />
              {searchRes.value.list.length > 0 && (
                <div class="mp-map-select-search__results">
                  {searchRes.value.list.map((item: any, i: number) => (
                    <div key={i} class="mp-map-select-search__item" onClick={() => selectPoi(item)}>
                      <div class="mp-map-select-search__item-name">{item.name}</div>
                      <div class="mp-map-select-search__item-addr">{item.address}</div>
                    </div>
                  ))}
                </div>
              )}
              {isInited.value && searchRes.value.list.length === 0 && searchVal.value && (
                <div class="mp-map-select-search__empty">{t('map.noData') as string}</div>
              )}
            </div>
            <div ref={containerRef} class="mp-map-select-canvas" />
            {isLoading.value && <div class="mp-map-select-loading">解析中…</div>}
          </div>
        </Popup>
      </>
    )
  },
})

export const MapSelect = withInstall(_MapSelect)
export { _MapSelect }
export default MapSelect
