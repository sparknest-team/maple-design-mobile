import type { InputHTMLAttributes } from 'vue'
import { useId } from '../utils/vue-compat'
import type { SearchResolvedProps } from './props'

/** One accessible editor; the reference remains the sole native form value carrier. */
export function useSearchInput(
  props: SearchResolvedProps,
  popupActive: () => boolean,
  referenceAttrs: () => InputHTMLAttributes,
) {
  const generated = 'search-' + useId()
  const getInputId = () => String(referenceAttrs().id ?? generated)
  const getReferenceId = () => (popupActive() ? generated + '-reference' : getInputId())
  const getPopupId = () => (popupActive() ? getInputId() : generated + '-history')
  const getLabel = () => {
    const label = props.ariaLabel ?? referenceAttrs()['aria-label'] ?? props.label
    return label == null ? undefined : String(label)
  }
  const getCommonAttrs = () => ({
    ...referenceAttrs(),
    'aria-label': getLabel(),
    'aria-busy': props.loading || referenceAttrs()['aria-busy'],
  })
  const getReferenceAttrs = () => ({
    ...getCommonAttrs(),
    id: getReferenceId(),
    'aria-hidden': popupActive() ? true : referenceAttrs()['aria-hidden'],
    tabindex: popupActive() ? -1 : referenceAttrs().tabindex,
  })
  const getPopupAttrs = () => ({
    ...getCommonAttrs(),
    id: getPopupId(),
    // The reference owns successful native submission, including implicit forms.
    // An explicit form attribute still associates editor constraints with that form.
    name: undefined,
    form: popupActive() ? referenceAttrs().form : '',
    'aria-hidden': popupActive() ? referenceAttrs()['aria-hidden'] : true,
    tabindex: popupActive() ? referenceAttrs().tabindex : -1,
  })
  return { getReferenceId, getPopupId, getLabel, getReferenceAttrs, getPopupAttrs }
}
