import {
  computed,
  defineComponent,
  getCurrentInstance,
  h,
  inject,
  nextTick,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  provide,
  ref,
  watch,
  type SlotsType,
} from 'vue'
import { IconLocation } from '@maple-design/icons-vue'
import type { AdcodeResolver } from '@sparknest/map-core'
import {
  defaultSelectionPresentation,
  invokeBeforeCommit,
  useFieldPresentation,
} from '../_components/field-presentation/context'
import EditorPanel from '../_components/field-presentation/EditorPanel.vue'
import FieldReference from '../_components/field-presentation/FieldReference.vue'
import FieldDecorator from '../field-decorator/FieldDecorator.vue'
import { provideFormErrorDescriptionBoundary, useFormErrorDescription } from '../form/error-description'
import { useFormItem } from '../form/item-provide'
import { useFormItemLabel } from '../form/label-context'
import { inputGroupKey } from '../input/context'
import { injectLocaleProvider } from '../locale-provider/provide'
import Popup from '../popup/Popup.vue'
import { createNamespace } from '../utils/components'
import { resolveEmptyValue, useEmptyValues } from '../utils/empty-value'
import {
  createPropResolver,
  mapGeocodingBusyKey,
  mapRuntimeDefaults,
  mapSelectRuntimeDefaults,
  readVuePropDefault,
  resolveMapLocaleText,
} from './composables/defaults'
import { useMapGeocode } from './composables/use-map-geocode'
import { useMapValue } from './composables/use-map-value'
import { pickPopupProps } from './core/config'
import {
  buildClearedMapValue,
  formatMapDisplayText,
  isMapValueEmpty,
  isSameCoordinate,
  mergeDefinedFields,
  mergeScopedPoiFields,
  readCoordinates,
  resolvePoiAlias,
  resolvePoiScope,
} from './core/value-model'
import { mapSelectEmits } from './emits'
import Map from './map'
import { mapProps, mapSelectProps } from './props'
import type {
  LocateResult,
  MapError,
  MapFieldNames,
  MapFullscreenChangeEvent,
  MapGeocoderHandler,
  MapLoadErrorSource,
  MapPoiKey,
  MapSelectReadSlotProps,
  MapSelectSlots,
  MapStatus,
  MapValue,
  MapVendor,
} from './types'

const { name, n, classes } = createNamespace('map-select')

const POPUP_OWNED_KEYS = new Set(['open', 'onUpdate:open', 'onOpenChange', 'class', 'popupContainer', 'title'])

export default defineComponent({
  name,
  inheritAttrs: false,
  props: mapSelectProps,
  slots: Object as SlotsType<MapSelectSlots>,
  emits: mapSelectEmits,
  setup(props, { attrs, slots, emit, expose }) {
    const instance = getCurrentInstance()
    const { t: providerT } = injectLocaleProvider()
    const t = (key: string) => resolveMapLocaleText(providerT, key)
    const inputGroup = inject(inputGroupKey, undefined)
    const { describe: describeError } = useFormErrorDescription()
    provideFormErrorDescriptionBoundary()
    const formLabel = useFormItemLabel()

    const presentation = useFieldPresentation(
      () => props.editMode,
      () => props.readPretty,
      defaultSelectionPresentation,
    )
    const emptyPolicy = useEmptyValues(props, undefined, Boolean(presentation.item))

    const {
      mergedSize,
      mergedStatus,
      mergedDisabled: formDisabled,
      mergedReadonly: formReadonly,
      eventHandlers,
    } = useFormItem({
      size: computed(() => props.size ?? inputGroup?.size.value),
      status: computed(() => props.status ?? inputGroup?.status.value),
      disabled: computed(() => props.disabled ?? inputGroup?.disabled.value),
      readonly: computed(() => props.readonly ?? inputGroup?.readonly.value),
    })
    const mergedVariant = computed(() => props.variant ?? inputGroup?.variant.value ?? 'outline')
    const mergedDisabled = computed(() => Boolean(formDisabled.value || inputGroup?.disabled.value))
    const mergedReadonly = computed(() => Boolean(formReadonly.value || inputGroup?.readonly.value))

    const resolver = createPropResolver(props, () => instance?.vnode.props, mapSelectRuntimeDefaults)
    const sp = <K extends keyof typeof mapSelectProps>(key: K) => resolver.withFallback(key, mapRuntimeDefaults)

    const effectiveVendor = computed<MapVendor>(
      () => sp('vendor') ?? readVuePropDefault<MapVendor>(mapProps.vendor) ?? 'amap',
    )
    const effectiveAdcodeResolver = computed(
      () => sp('adcodeResolver') ?? readVuePropDefault<AdcodeResolver>(mapProps.adcodeResolver),
    )
    const effectiveGeocoder = computed(
      () => sp('geocoder') ?? readVuePropDefault<MapGeocoderHandler>(mapProps.geocoder),
    )
    const effectiveShowName = computed(() => Boolean(resolver.own('showName')))
    const alias = computed(() =>
      resolvePoiAlias(sp('fieldNames') ?? readVuePropDefault<MapFieldNames>(mapProps.fieldNames)),
    )
    const scope = computed(() =>
      resolvePoiScope(sp('fields') ?? readVuePropDefault<readonly MapPoiKey[]>(mapProps.fields)),
    )

    const valueState = useMapValue({
      getModelValue: () => props.modelValue,
      getDefaultValue: () => props.defaultValue,
      scope,
      alias,
    })

    const localOpen = ref(Boolean(props.defaultOpen))
    const isBlocked = computed(() => mergedDisabled.value || mergedReadonly.value || presentation.readPretty.value)
    const sheetOpen = computed(() => !isBlocked.value && Boolean(props.open ?? localOpen.value))

    const triggerRef = ref<HTMLElement>()
    const referenceRef = ref<InstanceType<typeof FieldReference>>()
    const focused = ref(false)
    const resolvedDisplay = ref<MapValue | null>(null)
    const effectiveDisplayValue = computed<MapValue | null>(() => {
      const val = valueState.currentValue.value
      const cached = resolvedDisplay.value
      if (!val || !cached) {
        return val
      }
      const curCoords = readCoordinates(val, alias.value)
      const cachedCoords = readCoordinates(cached, alias.value)
      if (curCoords && cachedCoords && isSameCoordinate(curCoords, cachedCoords)) {
        return mergeScopedPoiFields({
          target: val,
          origin: cached,
          scope: scope.value,
          alias: alias.value,
          onlyMissing: true,
        })
      }
      return val
    })

    const focusTrigger = () => {
      if (presentation.editMode.value !== 'direct') {
        referenceRef.value?.focus()
      } else {
        triggerRef.value?.focus()
      }
    }

    let sessionInitialDraft: MapValue = effectiveDisplayValue.value
      ? mergeDefinedFields(effectiveDisplayValue.value)
      : {}
    let draftValue: MapValue = sessionInitialDraft
    const hasDraftSelection = ref(!isMapValueEmpty(sessionInitialDraft, alias.value))
    const mapSessionKey = ref(0)
    const sheetGeocoding = ref(false)
    const commitPending = ref(false)
    provide(mapGeocodingBusyKey, (busy: boolean) => {
      sheetGeocoding.value = busy
    })

    let active = false
    let attemptedResolveKey = ''
    let commitAbort: AbortController | undefined

    const geocode = useMapGeocode({
      alias,
      scope,
      getVendor: () => effectiveVendor.value,
      getGeocoder: () => effectiveGeocoder.value,
      getAdcodeResolver: () => effectiveAdcodeResolver.value,
      getShowName: () => effectiveShowName.value,
      isAlive: () => active,
      onError: (error) => emit('load-error', error, 'geocoder'),
    })

    const resetSessionDraft = () => {
      sessionInitialDraft = effectiveDisplayValue.value ? mergeDefinedFields(effectiveDisplayValue.value) : {}
      draftValue = sessionInitialDraft
      hasDraftSelection.value = !isMapValueEmpty(draftValue, alias.value)
      sheetGeocoding.value = false
    }

    const setOpen = (next: boolean) => {
      if (next && (isBlocked.value || props.loading || commitPending.value)) {
        return
      }
      if (next === sheetOpen.value) {
        return
      }
      localOpen.value = next
      emit('update:open', next)
      emit('open-change', next)
    }

    const runDisplayGeocode = async () => {
      const coords = readCoordinates(valueState.currentValue.value, alias.value)
      if (!coords || !effectiveGeocoder.value) {
        attemptedResolveKey = ''
        return
      }
      if (!active || sheetOpen.value || !valueState.currentValue.value) {
        return
      }
      const key = `${effectiveVendor.value}:${coords[0]},${coords[1]}:${effectiveShowName.value}`
      if (attemptedResolveKey === key) {
        return
      }
      attemptedResolveKey = key
      await geocode.resolveDisplayBackfill(
        effectiveDisplayValue.value,
        (resolved) => {
          if (active && !sheetOpen.value) {
            resolvedDisplay.value = resolved
          }
        },
        () => valueState.currentValue.value,
      )
    }

    watch(
      sheetOpen,
      (open, prev) => {
        if (open && !prev) {
          geocode.cancel(true)
          resetSessionDraft()
        } else if (!open && prev) {
          sheetGeocoding.value = false
          void runDisplayGeocode()
          if (!isBlocked.value) {
            void nextTick(() => {
              if (!sheetOpen.value && !isBlocked.value) {
                focusTrigger()
              }
            })
          }
        }
      },
      { flush: 'sync' },
    )

    watch(
      [
        () => readCoordinates(valueState.currentValue.value, alias.value)?.join(',') ?? '',
        () => Boolean(effectiveGeocoder.value),
        effectiveVendor,
        effectiveShowName,
      ],
      () => {
        if (!sheetOpen.value) {
          void runDisplayGeocode()
        }
      },
    )

    watch(isBlocked, (blocked) => {
      if (blocked && Boolean(props.open ?? localOpen.value)) {
        localOpen.value = false
        emit('update:open', false)
        emit('open-change', false)
      }
    })

    const isEmpty = computed(() =>
      isMapValueEmpty(valueState.currentValue.value, alias.value, emptyPolicy.emptyValues.value),
    )
    const displayText = computed(() =>
      isEmpty.value ? '' : formatMapDisplayText(effectiveDisplayValue.value, alias.value, effectiveShowName.value),
    )
    const readText = computed(() => (isEmpty.value ? emptyPolicy.emptyText.value || '-' : displayText.value || '-'))
    const readScope = computed<MapSelectReadSlotProps>(() => ({
      value: valueState.currentValue.value,
      text: readText.value,
      address: String(effectiveDisplayValue.value?.[alias.value.address] ?? ''),
      name: String(effectiveDisplayValue.value?.[alias.value.name] ?? ''),
      coordinates: readCoordinates(effectiveDisplayValue.value, alias.value),
    }))

    const commitUserValue = (nextValue: MapValue | null, scopedValue: MapValue, fullValue: MapValue) => {
      valueState.setLocalValue(nextValue)
      emit('update:modelValue', nextValue)
      emit('change', nextValue === null ? null : scopedValue, fullValue)
      eventHandlers.value?.onChange?.()
    }

    const handleConfirm = async () => {
      if (isBlocked.value || sheetGeocoding.value || commitPending.value || isMapValueEmpty(draftValue, alias.value)) {
        return false
      }
      const committed = valueState.buildCommit(draftValue)
      commitAbort?.abort()
      const controller = new AbortController()
      commitAbort = controller
      commitPending.value = true
      try {
        if (presentation.item?.validate && !(await presentation.item.validate(committed.value))) {
          return false
        }
        if (controller.signal.aborted) {
          return false
        }
        const allowed = await invokeBeforeCommit(props.beforeCommit, committed.value, {
          previousValue: valueState.currentValue.value,
          signal: controller.signal,
        })
        if (controller.signal.aborted || allowed === false) {
          return false
        }
        setOpen(false)
        commitUserValue(committed.value, committed.scoped, committed.full)
        return true
      } finally {
        if (commitAbort === controller) {
          commitPending.value = false
          commitAbort = undefined
        }
      }
    }

    const handleClear = (event?: Event) => {
      event?.stopPropagation()
      if (isBlocked.value || props.loading || commitPending.value) {
        return
      }
      geocode.cancel(true)
      attemptedResolveKey = ''
      resolvedDisplay.value = null
      const fallbackCleared = buildClearedMapValue(valueState.currentValue.value, scope.value, alias.value)
      const resolved = resolveEmptyValue(props, fallbackCleared) as MapValue | null
      const clearedDraft = resolved && typeof resolved === 'object' ? mergeDefinedFields(resolved) : {}
      sessionInitialDraft = clearedDraft
      draftValue = clearedDraft
      hasDraftSelection.value = !isMapValueEmpty(draftValue, alias.value)
      commitUserValue(resolved, resolved ?? {}, clearedDraft)
      emit('clear')
    }

    const handleSheetClear = (event?: Event) => {
      if (
        isBlocked.value ||
        sheetGeocoding.value ||
        commitPending.value ||
        (!hasDraftSelection.value && isEmpty.value)
      ) {
        return
      }
      if (isEmpty.value) {
        sessionInitialDraft = {}
        draftValue = {}
        hasDraftSelection.value = false
        mapSessionKey.value++
        return
      }
      handleClear(event)
      setOpen(false)
    }

    onMounted(() => {
      active = true
      void runDisplayGeocode()
    })
    onDeactivated(() => {
      active = false
      geocode.cancel(false)
      commitAbort?.abort()
      sheetGeocoding.value = false
      commitPending.value = false
    })
    onActivated(() => {
      if (!active) {
        active = true
        void runDisplayGeocode()
      }
    })
    onBeforeUnmount(() => {
      active = false
      geocode.cancel(false)
      commitAbort?.abort()
    })

    presentation.register({
      active: () => sheetOpen.value,
      cancel: () => setOpen(false),
      focus: focusTrigger,
    })
    expose({
      focus: focusTrigger,
      blur: () => {
        if (presentation.editMode.value === 'direct') {
          triggerRef.value?.blur()
        }
      },
      open: () => setOpen(true),
      close: () => setOpen(false),
    })

    const onTriggerFocus = (event: FocusEvent) => {
      focused.value = !isBlocked.value
      emit('focus', event)
      eventHandlers.value?.onFocus?.()
    }
    const onTriggerBlur = (event: FocusEvent) => {
      focused.value = false
      emit('blur', event)
      eventHandlers.value?.onBlur?.()
    }

    return () => {
      const { class: rootClass, style: rootStyle, id, ...restAttrs } = attrs
      const busy = Boolean(props.loading || geocode.isGeocoding.value || commitPending.value)

      if (presentation.readPretty.value) {
        return (
          <div
            class={[classes(n(), n('--read-pretty')), 'mp-field-presentation-host', rootClass]}
            style={rootStyle as any}
          >
            <div
              {...restAttrs}
              id={id as string | undefined}
              class={['mp-field-presentation__read', `mp-field-presentation__read--size-${mergedSize.value}`]}
              aria-busy={busy || undefined}
            >
              {slots.read ? slots.read(readScope.value) : readText.value}
            </div>
          </div>
        )
      }

      const placeholderText = props.placeholder ?? t('common.placeholderSelect')
      const popupTitle = String(props.popupProps?.title ?? t('map.title'))
      const labelledBy =
        (restAttrs['aria-labelledby'] as string | undefined) ??
        (restAttrs['aria-label'] == null ? formLabel?.value?.id : undefined)
      const describedBy = describeError(restAttrs['aria-describedby'] as string | undefined)
      const isReferenceMode = presentation.editMode.value !== 'direct'
      const referenceDisabled = mergedDisabled.value || mergedReadonly.value || commitPending.value
      const confirmDisabled =
        sheetGeocoding.value || !hasDraftSelection.value || mergedDisabled.value || mergedReadonly.value

      return (
        <>
          {isReferenceMode ? (
            <div
              class={[classes(n(), n(`--${presentation.editMode.value}`)), 'mp-field-presentation-host', rootClass]}
              style={rootStyle as any}
            >
              <FieldReference
                {...restAttrs}
                ref={referenceRef}
                id={sheetOpen.value ? undefined : (id as string | undefined)}
                class={[
                  classes(n('trigger'), [!displayText.value, n('trigger--placeholder')]),
                  `mp-field-presentation__reference--size-${mergedSize.value}`,
                ]}
                label={labelledBy ? undefined : ((restAttrs['aria-label'] as string | undefined) ?? placeholderText)}
                text={displayText.value}
                placeholder={placeholderText}
                open={sheetOpen.value}
                loading={busy}
                disabled={referenceDisabled}
                aria-labelledby={labelledBy}
                aria-describedby={describedBy}
                onOpen={() => setOpen(true)}
                onFocus={onTriggerFocus}
                onBlur={onTriggerBlur}
              />
              {props.name ? <input type="hidden" name={props.name} value={displayText.value} /> : null}
            </div>
          ) : (
            <FieldDecorator
              class={[classes(n()), rootClass]}
              style={rootStyle as any}
              value={displayText.value}
              size={mergedSize.value}
              variant={mergedVariant.value}
              status={mergedStatus.value}
              disabled={mergedDisabled.value}
              readonly={mergedReadonly.value}
              focused={!isBlocked.value && (focused.value || sheetOpen.value)}
              loading={busy}
              loadingMode={props.loadingMode}
              clearable={props.clearable && !isEmpty.value}
              cursor={mergedDisabled.value || mergedReadonly.value ? undefined : 'pointer'}
              onClear={handleClear}
              {...({ onClick: () => setOpen(true) } as Record<string, unknown>)}
              v-slots={{
                prefix: slots.prefix,
                'clear-icon': slots['clear-icon'],
                'loading-icon': slots['loading-icon'],
                suffix: () =>
                  slots.suffix ? slots.suffix() : h(IconLocation, { class: n('icon'), 'aria-hidden': 'true' }),
                default: () => (
                  <div
                    {...restAttrs}
                    ref={triggerRef}
                    id={id as string | undefined}
                    role="button"
                    tabindex={mergedDisabled.value ? -1 : 0}
                    class={classes(n('trigger'), [!displayText.value, n('trigger--placeholder')])}
                    aria-haspopup="dialog"
                    aria-expanded={sheetOpen.value}
                    aria-disabled={mergedDisabled.value || mergedReadonly.value || busy || undefined}
                    aria-label={
                      labelledBy ? undefined : ((restAttrs['aria-label'] as string | undefined) ?? placeholderText)
                    }
                    aria-labelledby={labelledBy}
                    aria-describedby={describedBy}
                    onFocus={onTriggerFocus}
                    onBlur={onTriggerBlur}
                    onKeydown={(event: KeyboardEvent) => {
                      if (
                        !event.defaultPrevented &&
                        !event.isComposing &&
                        (event.key === 'Enter' || event.key === ' ')
                      ) {
                        event.preventDefault()
                        setOpen(true)
                      }
                    }}
                  >
                    <span class={n('value')}>{displayText.value || placeholderText}</span>
                    {props.name ? <input type="hidden" name={props.name} value={displayText.value} /> : null}
                  </div>
                ),
              }}
            />
          )}

          <Popup
            placement="bottom"
            safeAreaInsetBottom
            unmountOnClose
            overlayClosable={!commitPending.value}
            escToClose={!commitPending.value}
            swipeToClose={!commitPending.value}
            {...pickPopupProps(props.popupProps, POPUP_OWNED_KEYS)}
            class={[n('sheet'), props.popupProps?.class]}
            open={sheetOpen.value}
            popupContainer={
              props.popupContainer !== undefined ? props.popupContainer : props.popupProps?.popupContainer
            }
            onUpdate:open={(next: boolean) => {
              if (!next && commitPending.value) {
                return
              }
              setOpen(next)
            }}
          >
            <EditorPanel
              title={popupTitle}
              label={popupTitle}
              intent="select"
              popupContainer={
                props.popupContainer !== undefined ? props.popupContainer : props.popupProps?.popupContainer
              }
              pending={commitPending.value}
              clearable={Boolean(props.clearable && (!isEmpty.value || hasDraftSelection.value))}
              needConfirm
              disabled={confirmDisabled}
              error={presentation.item?.message?.value}
              onCancel={() => setOpen(false)}
              onConfirm={() => void handleConfirm()}
              onClear={(event: MouseEvent) => handleSheetClear(event)}
            >
              {sheetOpen.value
                ? (() => {
                    const forwarded = resolver.pickForwarded()
                    return (
                      <Map
                        key={mapSessionKey.value}
                        {...forwarded}
                        center={forwarded.center ?? readCoordinates(props.defaultValue, alias.value)}
                        defaultValue={sessionInitialDraft}
                        style={props.mapStyle}
                        onChange={(_scoped: MapValue | null, full: MapValue) => {
                          draftValue = full ? mergeDefinedFields(full) : {}
                          hasDraftSelection.value = !isMapValueEmpty(draftValue, alias.value)
                        }}
                        onInit={(initial: MapValue, completed: MapValue) => {
                          const draftCoords = readCoordinates(draftValue, alias.value)
                          const completedCoords = readCoordinates(completed, alias.value)
                          if (!draftCoords || !completedCoords || isSameCoordinate(draftCoords, completedCoords)) {
                            draftValue = mergeDefinedFields(draftValue, completed)
                          }
                          hasDraftSelection.value = !isMapValueEmpty(draftValue, alias.value)
                          const curCoords = readCoordinates(valueState.currentValue.value, alias.value)
                          if (curCoords && completedCoords && isSameCoordinate(curCoords, completedCoords)) {
                            resolvedDisplay.value = mergeDefinedFields(completed)
                          }
                          emit('init', initial, completed)
                        }}
                        onStatus-change={(status: MapStatus) => emit('status-change', status)}
                        onSearch={(query: string) => emit('search', query)}
                        onLoad-error={(err: unknown, source: MapLoadErrorSource) => emit('load-error', err, source)}
                        onClick={(payload: { lng: number; lat: number }) => emit('click', payload)}
                        onMove-end={(payload: { lng: number; lat: number }) => emit('move-end', payload)}
                        onZoom-end={(payload: { zoom: number }) => emit('zoom-end', payload)}
                        onTiles-loaded={() => emit('tiles-loaded')}
                        onLocate={(payload: LocateResult) => emit('locate', payload)}
                        onLocate-error={(err: MapError) => emit('locate-error', err)}
                        onFullscreen-change={(payload: MapFullscreenChangeEvent) => emit('fullscreen-change', payload)}
                      />
                    )
                  })()
                : null}
            </EditorPanel>
          </Popup>
        </>
      )
    }
  },
})
