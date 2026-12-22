import { ref, watch, type Ref } from 'vue'

function* ancestorFieldsets(control: HTMLElement | null | undefined) {
  let parent = control?.parentElement
  while (parent) {
    const fieldset = parent.closest<HTMLFieldSetElement>('fieldset')
    if (!fieldset) {
      return
    }
    yield fieldset
    parent = fieldset.parentElement
  }
}

export function fieldsetDisablesControl(control: HTMLElement | null | undefined) {
  if (!control) {
    return false
  }
  for (const fieldset of ancestorFieldsets(control)) {
    if (!fieldset.disabled) {
      continue
    }
    const legend = Array.from(fieldset.children).find((child) => child.localName === 'legend')
    if (!legend?.contains(control)) {
      return true
    }
  }
  return false
}

export function useFieldsetDisabled(control: Ref<HTMLElement | undefined>) {
  const disabled = ref(false)
  watch(
    control,
    (element, _previous, onCleanup) => {
      const update = () => {
        disabled.value = fieldsetDisablesControl(element)
      }
      update()
      const Observer = element?.ownerDocument.defaultView?.MutationObserver
      const fieldsets = Array.from(ancestorFieldsets(element))
      if (!Observer || !fieldsets.length) {
        return
      }
      const observer = new Observer(update)
      for (const fieldset of fieldsets) {
        observer.observe(fieldset, { attributeFilter: ['disabled'], childList: true })
      }
      onCleanup(() => observer.disconnect())
    },
    { immediate: true, flush: 'post' },
  )
  return disabled
}
