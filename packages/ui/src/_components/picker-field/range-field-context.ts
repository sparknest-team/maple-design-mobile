import { computed, inject, provide, ref, type ComputedRef, type InjectionKey, type Ref } from 'vue'

export interface RangeWheelNowContext {
  show: ComputedRef<boolean>
  disabled: ComputedRef<boolean>
  select: () => void
}

// Each field owner provides its own state. Standalone panels get a local fallback.
const rangeFieldKey: InjectionKey<Ref<number>> = Symbol('range-field-index')
const rangeActivationKey: InjectionKey<Ref<number>> = Symbol('range-endpoint-activation')
const rangeWheelNowKey: InjectionKey<RangeWheelNowContext> = Symbol('range-wheel-now')

export function provideRangeWheelNow(context: RangeWheelNowContext) {
  provide(rangeWheelNowKey, context)
}

export function useRangeWheelNow() {
  return inject(rangeWheelNowKey, undefined)
}

export function provideRangeEndpointActivation() {
  const revision = ref(0)
  provide(rangeActivationKey, revision)
  return revision
}

export function useRangeEndpointActivation() {
  return inject(rangeActivationKey, undefined)
}

export function provideRangeField() {
  const activeIndex = ref(0)
  provide(rangeFieldKey, activeIndex)
  return activeIndex
}

/** A panel inherits its field index, or owns one index shared by its local renderers. */
export function provideRangePanel() {
  const activeIndex = inject(rangeFieldKey, undefined) ?? ref(0)
  provide(rangeFieldKey, activeIndex)
  return activeIndex
}

export function useRangeFieldIndex(disabled: () => readonly boolean[] = () => []) {
  const activeIndex = inject(rangeFieldKey, undefined) ?? ref(0)
  return computed({
    get: () => {
      const index = activeIndex.value === 1 ? 1 : 0
      return disabled()[index] && !disabled()[index ^ 1] ? index ^ 1 : index
    },
    set: (index: number) => {
      if ((index === 0 || index === 1) && !disabled()[index]) {
        activeIndex.value = index
      }
    },
  })
}
