import { defineComponent, h, type PropType } from 'vue'
import { IconSearch } from '@maple-design/icons-vue'
import Input from '../../input/Input.vue'
import { createNamespace } from '../../utils/components'
import type { MapSuggestion } from '../types'

const { name } = createNamespace('map-search-bar')

export default defineComponent({
  name,
  props: {
    n: { type: Function as PropType<(suffix?: string) => string>, required: true },
    classes: { type: Function as PropType<(...args: any[]) => any>, required: true },
    query: { type: String, required: true },
    placeholder: { type: String, required: true },
    emptyText: { type: String, required: true },
    disabled: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    dropdownOpen: { type: Boolean, default: false },
    searchExecuted: { type: Boolean, default: false },
    suggestions: { type: Array as PropType<MapSuggestion[]>, required: true },
    activeIndex: { type: Number, required: true },
    setRootRef: { type: Function as PropType<(el: HTMLElement | undefined) => void>, required: true },
    onInput: { type: Function as PropType<(val: string | null) => void>, required: true },
    onFocus: { type: Function as PropType<() => void>, required: true },
    onKeydown: { type: Function as PropType<(event: KeyboardEvent) => void>, required: true },
    onClose: { type: Function as PropType<() => void>, required: true },
    onHover: { type: Function as PropType<(idx: number) => void>, required: true },
    onSelect: { type: Function as PropType<(item: MapSuggestion) => void>, required: true },
  },
  setup(props) {
    let rootEl: HTMLElement | undefined
    const bindRef = (el: unknown) => {
      rootEl = el instanceof HTMLElement ? el : undefined
      props.setRootRef(rootEl)
    }

    return () => {
      const { n, classes } = props
      return (
        <div
          ref={bindRef}
          class={n('search')}
          onKeydown={props.onKeydown}
          onFocusout={(event: FocusEvent) => {
            const next = event.relatedTarget as Node | null
            if (next && rootEl?.contains(next)) {
              return
            }
            props.onClose()
          }}
        >
          <Input
            class={n('search-input')}
            disabled={props.disabled}
            loading={props.loading}
            clearable
            modelValue={props.query}
            placeholder={props.placeholder}
            onUpdate:modelValue={props.onInput}
            onFocus={props.onFocus}
            v-slots={{
              prefix: () => h(IconSearch, { 'aria-hidden': 'true' }),
            }}
          />
          {props.dropdownOpen && props.suggestions.length > 0 ? (
            <div class={n('search-dropdown')} role="listbox">
              {props.suggestions.map((item, idx) => (
                <div
                  key={`${item.name ?? ''}-${item.longitude ?? idx}-${item.latitude ?? idx}`}
                  class={classes(n('search-item'), [props.activeIndex === idx, n('search-item--selected')])}
                  role="option"
                  aria-selected={props.activeIndex === idx}
                  tabindex={0}
                  onMousedown={(e: MouseEvent) => e.preventDefault()}
                  onMouseenter={() => props.onHover(idx)}
                  onClick={() => props.onSelect(item)}
                  onKeydown={(event: KeyboardEvent) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      event.stopPropagation()
                      props.onSelect(item)
                    }
                  }}
                >
                  <div class={n('search-item-name')}>{item.name || item.address}</div>
                  {item.address ? <div class={n('search-item-address')}>{item.address}</div> : null}
                </div>
              ))}
            </div>
          ) : props.dropdownOpen && props.searchExecuted && !props.loading ? (
            <div class={n('search-empty')}>{props.emptyText}</div>
          ) : null}
        </div>
      )
    }
  },
})
