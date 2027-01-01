import { computed, ref, watch, type ComputedRef, type Ref } from 'vue'
import { composeCommittedValue, dataToScope, mergeDefinedFields, resolveInitialCenter } from '../core/value-model'
import type { MapPoiKey, MapValue, MapVendor } from '../types'

export interface UseMapValueOptions {
  getModelValue: () => MapValue | null | undefined
  getDefaultValue: () => MapValue | null | undefined
  scope: ComputedRef<MapPoiKey[]>
  alias: ComputedRef<Record<MapPoiKey, string>>
  getVendor?: () => MapVendor
  getCenter?: () => [number, number] | undefined
  cloneInitial?: (value: MapValue) => MapValue
}

export function useMapValue(options: UseMapValueOptions) {
  const clone = options.cloneInitial ?? ((val: MapValue) => mergeDefinedFields(val))
  const initialDefault = options.getDefaultValue()
  const localValue = ref<MapValue | null>(initialDefault ? clone(initialDefault) : null)

  // Strict controlled check: `modelValue !== undefined` (so `modelValue={null}` stays strictly controlled,
  // while passthrough `:model-value="undefined"` remains uncontrolled).
  const isControlled = () => options.getModelValue() !== undefined

  watch(
    options.getModelValue,
    (next, prev) => {
      if (prev !== undefined && next === undefined) {
        localValue.value = null
      }
    },
    { flush: 'sync' },
  )

  const currentValue = computed<MapValue | null>(() =>
    isControlled() ? (options.getModelValue() ?? null) : localValue.value,
  )

  const draftState: Ref<MapValue> = ref(
    dataToScope({
      origin: currentValue.value,
      scope: options.scope.value,
      alias: options.alias.value,
    }),
  )

  const syncDraftFromModel = () => {
    draftState.value = dataToScope({
      origin: currentValue.value,
      scope: options.scope.value,
      alias: options.alias.value,
    })
  }

  const getInitialCenter = (): [number, number] =>
    resolveInitialCenter({
      vendor: options.getVendor?.(),
      center: options.getCenter?.(),
      value: currentValue.value,
      defaultValue: options.getDefaultValue(),
      alias: options.alias.value,
    })

  const setLocalValue = (next: MapValue | null | undefined) => {
    localValue.value = next ?? null
  }

  const buildCommit = (nextDraft: MapValue) => {
    draftState.value = { ...nextDraft }
    return composeCommittedValue({
      previous: currentValue.value,
      draft: draftState.value,
      scope: options.scope.value,
      alias: options.alias.value,
    })
  }

  return {
    localValue,
    isControlled,
    currentValue,
    draftState,
    syncDraftFromModel,
    getInitialCenter,
    setLocalValue,
    buildCommit,
  }
}
