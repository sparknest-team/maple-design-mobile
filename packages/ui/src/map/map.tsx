import {
  computed,
  defineComponent,
  getCurrentInstance,
  inject,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  provide,
  ref,
  toRaw,
  watch,
} from 'vue'
import { fieldEditorBoundary } from '../_components/field-presentation/context'
import { isolateEditorForm } from '../_components/field-presentation/form-bridge'
import Button from '../button/base'
import { provideFormErrorDescriptionBoundary } from '../form/error-description'
import { useFormItem } from '../form/item-provide'
import { injectLocaleProvider } from '../locale-provider/provide'
import { createNamespace } from '../utils/components'
import MapPoiCard from './components/MapPoiCard'
import MapSearchBar from './components/MapSearchBar'
import {
  createPropResolver,
  mapGeocodingBusyKey,
  mapRuntimeDefaults,
  resolveMapLocaleText,
} from './composables/defaults'
import { useMapEngine } from './composables/use-map-engine'
import { useMapGeocode } from './composables/use-map-geocode'
import { useMapSearch } from './composables/use-map-search'
import { useMapValue } from './composables/use-map-value'
import { serializeEngineConfig } from './core/config'
import {
  dataToScope,
  hasScopedValueChanged,
  isMapValueEmpty,
  isSameCoordinate,
  mergeScopedPoiFields,
  needsDisplayBackfill,
  readCoordinates,
  resolvePoiAlias,
  resolvePoiScope,
} from './core/value-model'
import { mapEmits } from './emits'
import { mapProps } from './props'
import type { MapValue, MapVendor } from './types'

const MAP_CONTROL_THEME_VARS: Record<string, string> = {
  '--sparknest-map-control-bg': 'color-mix(in srgb, var(--mp-sys-color-surface-overlay) 86%, transparent)',
  '--sparknest-map-control-color': 'var(--mp-sys-color-content-primary)',
  '--sparknest-map-control-border': 'color-mix(in srgb, var(--mp-sys-color-border-default) 80%, transparent)',
  '--sparknest-map-control-border-width': 'var(--mp-sys-border-width)',
  '--sparknest-map-control-radius': 'var(--mp-sys-radius-pill)',
  '--sparknest-map-control-hover-bg': 'var(--mp-sys-color-state-hover)',
  '--sparknest-map-control-accent': 'var(--mp-sys-color-action-primary)',
  '--sparknest-map-control-focus-ring': 'var(--mp-sys-focus-ring-color, var(--mp-sys-color-action-primary))',
  '--sparknest-map-control-danger': 'var(--mp-sys-color-content-danger, #ef4444)',
  '--sparknest-map-control-shadow': 'var(--mp-sys-shadow-md)',
  '--sparknest-map-control-font-family': 'var(--mp-sys-font-family)',
}

const { name, n, classes } = createNamespace('map')

export default defineComponent({
  name,
  inheritAttrs: false,
  props: mapProps,
  emits: mapEmits,
  setup(props, { attrs, emit, expose }) {
    isolateEditorForm()
    provide(fieldEditorBoundary, true)
    provideFormErrorDescriptionBoundary()

    const instance = getCurrentInstance()
    const localeProvider = injectLocaleProvider()
    const t = (key: string) => resolveMapLocaleText(localeProvider?.t, key)
    const notifyGeocoding = inject(mapGeocodingBusyKey, undefined)
    const { mergedDisabled, mergedReadonly, eventHandlers } = useFormItem({
      disabled: computed(() => props.disabled),
      readonly: computed(() => props.readonly),
    })

    const { own: p } = createPropResolver(props, () => instance?.vnode.props, mapRuntimeDefaults)
    const alias = computed(() => resolvePoiAlias(p('fieldNames')))
    const scope = computed(() => resolvePoiScope(p('fields')))
    const effectiveVendor = computed<MapVendor>(() => p('vendor') ?? 'amap')
    const hasEngineSource = computed(() => Boolean(p('apiKey')?.trim() || p('provider')))
    const engineConfigSig = computed(() =>
      serializeEngineConfig({
        vendor: effectiveVendor.value,
        apiKey: p('apiKey'),
        securityJsCode: p('securityJsCode'),
        serviceHost: p('serviceHost'),
        mapId: p('mapId'),
        sdkUrl: p('sdkUrl'),
        plugins: p('plugins'),
        language: p('language'),
        region: p('region'),
        coordinateType: p('coordinateType'),
        loader: p('loader'),
      }),
    )

    const canvasRef = ref<HTMLElement>()
    let alive = true
    let active = true
    let mounted = false

    const valueState = useMapValue({
      getModelValue: () => props.modelValue,
      getDefaultValue: () => props.defaultValue,
      scope,
      alias,
      getVendor: () => effectiveVendor.value,
      getCenter: () => p('center'),
      cloneInitial: (val) => ({ ...val }),
    })

    let lastModelSnapshot: MapValue | null = valueState.currentValue.value
      ? dataToScope({ origin: valueState.currentValue.value, scope: scope.value, alias: alias.value })
      : null

    const commitUserValue = (nextDraft: MapValue) => {
      const committed = valueState.buildCommit(nextDraft)
      valueState.setLocalValue(committed.value)
      lastModelSnapshot = dataToScope({ origin: committed.value, scope: scope.value, alias: alias.value })
      emit('update:modelValue', committed.value)
      emit('change', committed.scoped, committed.full)
      eventHandlers.value?.onChange?.()
    }

    const reportError = (error: unknown, source: 'sdk' | 'search' | 'geocoder' | 'locate') => {
      if (alive) {
        emit('load-error', error, source)
      }
    }

    const engineHolder: { current?: ReturnType<typeof useMapEngine> } = {}
    const geocode = useMapGeocode({
      alias,
      scope,
      getVendor: () => effectiveVendor.value,
      getGeocoder: () => p('geocoder'),
      getAdcodeResolver: () => p('adcodeResolver'),
      getShowName: () => Boolean(p('showName')),
      getMap: () => engineHolder.current?.mapInstance.value,
      isAlive: () => alive && active,
      notifyBusy: notifyGeocoding,
      onError: (error) => reportError(error, 'geocoder'),
    })

    const backfillIfNeeded = () =>
      geocode.resolveDisplayBackfill(
        valueState.currentValue.value,
        (resolved) => {
          valueState.draftState.value = mergeScopedPoiFields({
            target: valueState.draftState.value,
            origin: resolved,
            scope: scope.value,
            alias: alias.value,
            exclude: ['longitude', 'latitude'],
            onlyMissing: true,
          })
        },
        () => valueState.currentValue.value,
      )

    const searchHolder: { current?: ReturnType<typeof useMapSearch> } = {}
    const engineRef = useMapEngine({
      canvasRef,
      alias,
      hasEngineSource,
      engineConfigSig,
      isDisabled: () => mergedDisabled.value,
      isReadonly: () => mergedReadonly.value,
      isAlive: () => alive,
      isActive: () => active,
      isMounted: () => mounted,
      getVendor: () => effectiveVendor.value,
      getProvider: () => p('provider'),
      getApiKey: () => p('apiKey'),
      getSecurityJsCode: () => p('securityJsCode'),
      getServiceHost: () => p('serviceHost'),
      getMapId: () => p('mapId'),
      getSdkUrl: () => p('sdkUrl'),
      getPlugins: () => p('plugins'),
      getLanguage: () => p('language'),
      getRegion: () => p('region'),
      getCoordinateType: () => p('coordinateType'),
      getLoader: () => p('loader'),
      getGeocoder: () => p('geocoder'),
      getAdcodeResolver: () => p('adcodeResolver'),
      getLocator: () => p('locator'),
      getControls: () => p('controls'),
      getCenter: () => p('center'),
      getZoom: () => p('zoom'),
      getInitialCenter: valueState.getInitialCenter,
      getDraft: () => valueState.draftState.value,
      syncDraftFromModel: valueState.syncDraftFromModel,
      onStatus: (status) => emit('status-change', status),
      onError: reportError,
      onReady: () => searchHolder.current?.flushPendingSearch(),
      onAfterInit: async () => {
        const snap = dataToScope({
          origin: valueState.currentValue.value,
          scope: scope.value,
          alias: alias.value,
        })
        await backfillIfNeeded()
        if (alive) {
          emit('init', snap, { ...toRaw(valueState.draftState.value) })
        }
      },
      commitUserValue,
      cancelGeocode: geocode.cancel,
      reverseGeocodePoint: geocode.reverseGeocodePoint,
      scheduleReverseGeocode: geocode.scheduleReverseGeocode,
      emitEvent: {
        click: (payload) => emit('click', payload),
        moveEnd: (payload) => emit('move-end', payload),
        zoomEnd: (payload) => emit('zoom-end', payload),
        tilesLoaded: () => emit('tiles-loaded'),
        locate: (payload) => emit('locate', payload),
        locateError: (err) => emit('locate-error', err),
        fullscreenChange: (payload) => emit('fullscreen-change', payload),
      },
    })

    engineHolder.current = engineRef
    const searchRef = useMapSearch({
      alias,
      scope,
      mapInstance: engineRef.mapInstance,
      mapStatus: engineRef.mapStatus,
      hasEngineSource,
      isDisabled: () => mergedDisabled.value || mergedReadonly.value,
      getSearchDelay: () => p('searchDelay'),
      getSearchHandler: () => p('search'),
      getGeocoder: () => p('geocoder'),
      getDraft: () => valueState.draftState.value,
      getCameraCenter: () => [engineRef.actualCamera.value.lng, engineRef.actualCamera.value.lat],
      isAlive: () => alive && active,
      panMapTo: engineRef.panMapTo,
      reverseGeocodePoint: geocode.reverseGeocodePoint,
      commitUserValue,
      onSearchEmit: (q) => emit('search', q),
      onError: (error) => reportError(error, 'search'),
    })
    searchHolder.current = searchRef

    watch(
      [valueState.currentValue, alias, scope],
      () => {
        if (!hasScopedValueChanged(lastModelSnapshot, valueState.currentValue.value, scope.value, alias.value)) {
          return
        }
        const prevCoords = readCoordinates(lastModelSnapshot, alias.value)
        lastModelSnapshot = valueState.currentValue.value
          ? dataToScope({ origin: valueState.currentValue.value, scope: scope.value, alias: alias.value })
          : null
        const incomingCoords = readCoordinates(valueState.currentValue.value, alias.value)
        valueState.syncDraftFromModel()
        if (incomingCoords) {
          if (
            !isSameCoordinate(incomingCoords, prevCoords) &&
            !isSameCoordinate(incomingCoords, [engineRef.actualCamera.value.lng, engineRef.actualCamera.value.lat])
          ) {
            engineRef.panMapTo(incomingCoords[0], incomingCoords[1])
          }
          if (needsDisplayBackfill(valueState.currentValue.value, scope.value, alias.value, Boolean(p('showName')))) {
            void backfillIfNeeded()
          }
        } else if (prevCoords) {
          engineRef.panMapTo(engineRef.actualCamera.value.lng, engineRef.actualCamera.value.lat)
        }
      },
      { deep: true },
    )

    onMounted(() => {
      mounted = true
      void engineRef.initEngine()
    })
    onDeactivated(() => {
      active = false
      geocode.cancel(false)
      if (engineRef.mapStatus.value.phase === 'loading') {
        engineRef.releaseEngine()
      }
    })
    onActivated(() => {
      if (!active) {
        active = true
        if (hasEngineSource.value && !engineRef.mapInstance.value && engineRef.mapStatus.value.phase !== 'error') {
          void engineRef.initEngine()
        }
      }
    })
    onBeforeUnmount(() => {
      alive = false
      active = false
      mounted = false
      engineRef.releaseEngine()
    })

    expose({
      getMap: () => engineRef.mapInstance.value,
      retry: () => engineRef.initEngine(),
      locate: () => engineRef.locateMe(),
    })

    return () => {
      const draft = valueState.draftState.value
      const poiName = String(draft[alias.value.name] ?? '').trim()
      const poiAddress = String(draft[alias.value.address] ?? '').trim()
      const coords = readCoordinates(draft, alias.value)
      const hasSelection = !isMapValueEmpty(draft, alias.value)
      const showNameEnabled = Boolean(p('showName'))
      const displayAddress = hasSelection
        ? poiAddress || (coords ? `${coords[0]}, ${coords[1]}` : !showNameEnabled ? poiName : '')
        : t('common.placeholderSelect')
      const canEditAddress = Boolean(
        hasSelection && p('showEditButton') && !mergedDisabled.value && !mergedReadonly.value,
      )
      const phase = engineRef.mapStatus.value.phase
      const { class: rootClass, style: rootStyle, ...restAttrs } = attrs

      return (
        <div
          {...restAttrs}
          class={[
            classes(
              n(),
              [mergedDisabled.value, n('--disabled')],
              [mergedReadonly.value, n('--readonly')],
              [phase === 'idle', n('--local')],
              [phase === 'error', n('--error')],
            ),
            rootClass,
          ]}
          style={[MAP_CONTROL_THEME_VARS, rootStyle] as any}
        >
          {p('showTips') ? <div class={n('tips')}>{t('map.dragAndSelectTips')}</div> : null}
          <div class={n('viewport')}>
            {p('searchable') && phase !== 'error' ? (
              <MapSearchBar
                n={n}
                classes={classes}
                query={searchRef.searchQuery.value}
                placeholder={t('map.searchPlaceholder')}
                emptyText={t('map.noData')}
                disabled={!searchRef.canSearch.value}
                loading={searchRef.isSearching.value}
                dropdownOpen={searchRef.dropdownOpen.value}
                searchExecuted={searchRef.searchExecuted.value}
                suggestions={searchRef.suggestions.value}
                activeIndex={searchRef.activeSuggestionIndex.value}
                setRootRef={(el) => {
                  searchRef.searchRootRef.value = el
                }}
                onInput={searchRef.handleSearchInput}
                onFocus={() => {
                  if (
                    searchRef.searchQuery.value.trim() &&
                    (searchRef.suggestions.value.length > 0 || searchRef.searchExecuted.value)
                  ) {
                    searchRef.dropdownOpen.value = true
                  }
                }}
                onKeydown={searchRef.handleSearchKeydown}
                onClose={searchRef.closeDropdown}
                onHover={(idx) => {
                  searchRef.activeSuggestionIndex.value = idx
                }}
                onSelect={(item) => void searchRef.selectSuggestion(item)}
              />
            ) : null}

            <svg class={n('position-dot')} viewBox="0 0 12 12" aria-hidden="true">
              <circle cx="6" cy="6" r="5" fill="currentColor" fill-opacity="0.22" />
              <circle cx="6" cy="6" r="2.5" fill="currentColor" />
            </svg>

            {phase !== 'error' ? (
              <MapPoiCard
                n={n}
                classes={classes}
                hasSelection={hasSelection}
                isGeocoding={geocode.isGeocoding.value}
                showName={showNameEnabled}
                showEditDialog={Boolean(p('showEditButton'))}
                poiName={poiName}
                poiAddress={poiAddress}
                displayAddress={displayAddress}
                canEditAddress={canEditAddress}
                editLabel={t('map.editAddress')}
                popupContainer={p('popupContainer')}
                onCommitAddress={(addr) => commitUserValue({ ...draft, [alias.value.address]: addr })}
              />
            ) : null}

            {phase === 'error' ? (
              <div class={n('fallback')} role="alert">
                <div class={n('fallback-content')}>
                  <span>{t('map.initError')}</span>
                  <Button size="sm" onClick={() => void engineRef.initEngine()}>
                    {t('map.retry')}
                  </Button>
                </div>
              </div>
            ) : phase === 'idle' ? (
              <div class={n('local-notice')} role="note">
                {t('map.noSdkTips')}
              </div>
            ) : null}

            <div ref={canvasRef} class={n('canvas')} />
          </div>
        </div>
      )
    }
  },
})
