import { computed, inject, provide, ref, type ComputedRef, type InjectionKey } from 'vue'

type FormLabel = { id: string; target?: string }
const labelKey: InjectionKey<ComputedRef<FormLabel | undefined>> = Symbol('form-item-label')

export function provideFormItemLabel(options: {
  generated: string
  noStyle: () => boolean
  visible: () => boolean
  target: () => string | undefined
}) {
  const group = ref(false)
  const parent = inject(labelKey, undefined)
  const ownId = computed(() => (options.noStyle() || !options.visible() ? undefined : options.generated))
  const label = computed(() => {
    if (options.noStyle()) {
      return parent?.value
    }
    if (!ownId.value) {
      return undefined
    }
    const target = options.target()
    if (group.value && !target) {
      return undefined
    }
    return { id: ownId.value, target: typeof target === 'string' && target ? target : undefined }
  })
  provide(labelKey, label)
  return { label, ownId, group }
}

export function useFormItemLabel() {
  return inject(labelKey, undefined)
}

export function isolateFormItemLabel() {
  provide(
    labelKey,
    computed(() => undefined),
  )
}
