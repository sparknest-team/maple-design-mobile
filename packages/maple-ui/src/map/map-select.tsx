/**
 * MpMapSelect：移动端弹层选点表单器。
 * 逻辑与 Cedar MapSelect 共享（纯 emit + vendor + search/geocoder 对象化），
 * UI：BottomSheet（底部滑出）+ 全宽搜索 + 44px 触摸目标 + 安全区适配。
 */
import { computed, defineComponent, h, nextTick, onUnmounted, provide, ref, toRaw, watch } from 'vue'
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
    let geocodeSeq = 0

    provide(mapStatusKey, mapStatus)

    // ---- 纯 emit v-model ----
    function updateModelValue() {
      const data = dataToScope({ origin: value_.value, scope: valueKeyScope.value, alias: valueKeyAlias.value })
      emit('update:modelValue', data)
      emit('change', data, toRaw(value_.value))
    }

    /**
     * 反查补全 value_ 中缺失的 scope 字段（名称/地址等）。
     * 外部只给坐标时（如 demo 的 3s 赋值），moveend 被抑制且坐标未变守卫跳过，
     * 名称/地址永远为空——这里显式反查。
     */
    async function fillMissingFields() {
      if (
        !service ||
        typeof value_.value?.[valueKeyAlias.value.longitude] !== 'number' ||
        typeof value_.value?.[valueKeyAlias.value.latitude] !== 'number'
      ) {
        return
      }
      const missing = valueKeyScope.value.some(
        (key) =>
          key !== 'longitude' && key !== 'latitude' && typeof value_.value?.[valueKeyAlias.value[key]] === 'undefined',
      )
      if (!missing) {
        return
      }
      const seq = ++geocodeSeq
      try {
        const res = await service.geocoder(
          value_.value[valueKeyAlias.value.longitude],
          value_.value[valueKeyAlias.value.latitude],
        )
        if (isUnmounted || seq !== geocodeSeq) {
          return
        }
        const data = realTransformAlias(res as any, valueKeyAlias.value) as Record<string, any>
        Object.keys(data).forEach((key) => {
          if (data[key] !== undefined && value_.value[key] === undefined) {
            value_.value[key] = data[key]
          }
        })
        updateModelValue()
      } catch (e) {
        console.warn('[mp-map] fillMissingFields failed:', e)
      }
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
          if (
            value_.value?.[valueKeyAlias.value.longitude] === lng &&
            value_.value?.[valueKeyAlias.value.latitude] === lat
          ) {
            return
          }
          const seq = ++geocodeSeq
          isLoading.value = true
          emit('geocoding')
          try {
            const res = await service.geocoder(lng, lat)
            if (isUnmounted || seq !== geocodeSeq) {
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
            if (seq === geocodeSeq) {
              isLoading.value = false
              emit('geocoded')
            }
          }
        },
        null,
      )

      // 初始反查补全（外部只给坐标时，反显名称/地址）
      await fillMissingFields()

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
        // 外部赋值后，如果弹层已打开且引擎就绪，反查补全缺失字段
        if (show.value && ctx && service) {
          fillMissingFields()
        }
      },
      { immediate: true, deep: true },
    )

    // 弹层打开 → 等 Popup 动画完成、containerRef 挂到 DOM 后再初始化引擎
    watch(show, (open) => {
      if (open) {
        nextTick(() => {
          setTimeout(() => initEngine(), 200)
        })
      }
    })

    // 兜底：containerRef 变为可用时重试
    watch(containerRef, (el) => {
      if (el && show.value && !ctx && !engineLoadFailed) {
        initEngine()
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
        <div style={{ cursor: 'pointer', minHeight: '44px' }} onClick={openSheet}>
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
          style={{
            height: (props.mapStyle as any)?.height ?? '60vh',
            borderRadius: '16px 16px 0 0',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            background: '#fff',
            boxShadow: '0 -4px 24px rgba(0,0,0,0.12)',
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
        >
          {/* 顶栏：标题 + 确认按钮 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              borderBottom: '1px solid #f0f0f0',
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: '16px', fontWeight: 600, color: '#1d2129' }}>{t('map.title') as string}</span>
            <Button status="primary" size="sm" disabled={confirmDisabled.value} onClick={handleConfirm}>
              {t('map.confirm') as string}
            </Button>
          </div>

          {/* 主体：搜索 + 地图 */}
          <div
            style={{
              position: 'relative',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* 搜索栏 */}
            <div
              style={{
                position: 'relative',
                zIndex: 10,
                padding: '8px 16px',
                flexShrink: 0,
                background: '#fff',
              }}
            >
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
                style={{ height: '44px', fontSize: '15px' }}
              />
              {searchRes.value.list.length > 0 && (
                <div
                  style={{
                    maxHeight: '200px',
                    overflowY: 'auto',
                    marginTop: '4px',
                    borderRadius: '8px',
                    background: '#fff',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                  }}
                >
                  {searchRes.value.list.map((item: any, i: number) => (
                    <div
                      key={i}
                      style={{
                        minHeight: '52px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        padding: '8px 16px',
                        cursor: 'pointer',
                      }}
                      onClick={() => selectPoi(item)}
                    >
                      <div style={{ fontSize: '15px', fontWeight: 500, color: '#1d2129', lineHeight: '1.4' }}>
                        {item.name}
                      </div>
                      <div
                        style={{
                          fontSize: '13px',
                          color: '#86909c',
                          lineHeight: '1.4',
                          marginTop: '2px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.address}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {isInited.value && searchRes.value.list.length === 0 && searchVal.value && (
                <div
                  style={{
                    padding: '16px',
                    textAlign: 'center',
                    fontSize: '14px',
                    color: '#86909c',
                    background: '#fff',
                    borderRadius: '8px',
                    marginTop: '4px',
                  }}
                >
                  {t('map.noData') as string}
                </div>
              )}
            </div>

            {/* 地图区域：SDK 容器 + 覆盖层（必须在容器外部，防止被 SDK 清除） */}
            <div
              style={{
                flex: 1,
                minHeight: '200px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* SDK 画布容器（AMap 会接管此 div 的内容） */}
              <div ref={containerRef} style={{ position: 'absolute', inset: 0 }} />
              {/* 中心锚点：十字准星（与 Cedar 一致的 SVG） */}
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  zIndex: 100,
                  width: '36px',
                  height: '36px',
                  margin: '-18px 0 0 -18px',
                  color: '#165DFF',
                  pointerEvents: 'none',
                  filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.24))',
                }}
              >
                <path
                  d="M12 2v4M12 18v4M2 12h4M18 12h4"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  fill="none"
                />
                <circle cx="12" cy="12" r="3.5" fill="currentColor" />
              </svg>

              {/* POI 信息卡：显示当前选中位置名称/地址 */}
              {!isLoading.value &&
                (value_.value?.[valueKeyAlias.value.address] || value_.value?.[valueKeyAlias.value.name]) && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '50%',
                      left: '50%',
                      zIndex: 100,
                      maxWidth: 'calc(100% - 32px)',
                      padding: '10px 16px',
                      background: 'rgba(255,255,255,0.96)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.6)',
                      borderRadius: '10px',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.16), 0 2px 8px rgba(0,0,0,0.1)',
                      transform: 'translate(-50%, -16px)',
                      transformOrigin: '50% 100%',
                      pointerEvents: 'none',
                    }}
                  >
                    {props.showName && value_.value[valueKeyAlias.value.name] && (
                      <div
                        style={{
                          fontSize: '14px',
                          fontWeight: 500,
                          color: '#1d2129',
                          lineHeight: '1.4',
                          marginBottom: value_.value[valueKeyAlias.value.address] ? '2px' : 0,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {value_.value[valueKeyAlias.value.name]}
                      </div>
                    )}
                    {value_.value[valueKeyAlias.value.address] && (
                      <div
                        style={{
                          fontSize: '12px',
                          color: '#86909c',
                          lineHeight: '1.5',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          wordBreak: 'break-all',
                        }}
                      >
                        {value_.value[valueKeyAlias.value.address]}
                      </div>
                    )}
                  </div>
                )}
            </div>

            {/* 逆地理解析中提示 */}
            {isLoading.value && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '50%',
                  left: '50%',
                  zIndex: 20,
                  transform: 'translate(-50%, -20px)',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.94)',
                  backdropFilter: 'blur(8px)',
                  fontSize: '14px',
                  color: '#4e5969',
                  pointerEvents: 'none',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                }}
              >
                地址解析中…
              </div>
            )}
          </div>
        </Popup>
      </>
    )
  },
})

export const MapSelect = withInstall(_MapSelect)
export { _MapSelect }
export default MapSelect
