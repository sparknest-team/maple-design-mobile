import { isInteractiveAriaRole } from '../_utils/aria-role'
import { isEditable } from '../_utils/is-editable'

/** Native labels do not activate ARIA sliders, which are not labelable elements. */
export function focusExplicitSlider(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) {
    return
  }
  const label = event.currentTarget as HTMLElement | null
  if (!label || label.nodeType !== 1 || label.tagName !== 'LABEL') {
    return
  }
  const origin = event.target as Element | null
  let descendant = origin?.nodeType === 1 ? origin : null
  while (descendant && descendant !== label) {
    if (
      descendant.matches('a[href],button,input,select,textarea') ||
      isInteractiveAriaRole(descendant.getAttribute('role')) ||
      (descendant.hasAttribute('contenteditable') && isEditable(descendant as HTMLElement))
    ) {
      return
    }
    descendant = descendant.parentElement
  }
  const id = label.getAttribute('for')
  if (!id || (label as HTMLLabelElement).control) {
    return
  }
  const root = label.getRootNode() as Document | ShadowRoot
  if (typeof root.getElementById !== 'function') {
    return
  }
  const target = root.getElementById(id)
  if (!target) {
    return
  }
  const previous = root.activeElement
  const previousDocument = label.ownerDocument.activeElement
  // Native label activation happens after propagation: honor ancestor cancellation
  // and do not override focus that an event handler moved in the meantime.
  setTimeout(() => {
    if (
      event.defaultPrevented ||
      !label.isConnected ||
      label.getRootNode() !== root ||
      label.getAttribute('for') !== id ||
      root.getElementById(id) !== target ||
      root.activeElement !== previous ||
      label.ownerDocument.activeElement !== previousDocument
    ) {
      return
    }
    if (target.hasAttribute('data-field-reference')) {
      const reference = target as HTMLElement
      if (
        reference.tabIndex < 0 ||
        reference.getAttribute('aria-disabled') === 'true' ||
        reference.closest('[inert], [aria-hidden="true"]')
      ) {
        return
      }
      reference.focus()
      const mode = reference.getAttribute('data-field-reference')
      if (mode === 'popup' || mode === 'click') {
        reference.click()
      }
      return
    }
    const sliders = target.matches('[role="slider"]')
      ? [target]
      : Array.from(target.querySelectorAll('[role="slider"]'))
    if (sliders.length !== 1) {
      return
    }
    const slider = sliders[0] as HTMLElement
    if (
      target !== slider &&
      !Array.from(target.classList).some(
        (name) => name.endsWith('-slider') && slider.classList.contains(`${name}__thumb`),
      )
    ) {
      return
    }
    if (
      slider.tabIndex < 0 ||
      slider.getAttribute('aria-disabled') === 'true' ||
      slider.closest('[inert], [aria-hidden="true"]')
    ) {
      return
    }
    slider.focus()
  }, 0)
}
