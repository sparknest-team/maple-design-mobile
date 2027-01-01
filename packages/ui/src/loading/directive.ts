import {
  defineComponent,
  h,
  reactive,
  render,
  type ComponentPublicInstance,
  type Directive,
  type DirectiveBinding,
} from 'vue'
import { acquireScrollLock } from '../utils/scroll-lock'
import Loading from './Loading.vue'
import type { LoadingSize, LoadingType } from './props'

const locks = new WeakMap<Document, { count: number; owned: boolean; releaseScrollLock: () => void }>()

function acquireBodyLock(document: Document) {
  let state = locks.get(document)
  if (!state) {
    const owned = !document.body.classList.contains('mp-loading-parent--hidden')
    const releaseScrollLock = acquireScrollLock(document.body, { reserveScrollBar: true })
    if (owned) {
      document.body.classList.add('mp-loading-parent--hidden')
    }
    state = { count: 0, owned, releaseScrollLock }
    locks.set(document, state)
  }
  const lease = state
  lease.count++
  let released = false
  return () => {
    if (released) {
      return
    }
    released = true
    if (--lease.count === 0) {
      if (lease.owned) {
        document.body.classList.remove('mp-loading-parent--hidden')
      }
      lease.releaseScrollLock()
      locks.delete(document)
    }
  }
}

const INSTANCE_KEY = Symbol('MapleLoading')

export interface LoadingDirectiveOptions {
  loading: boolean
  tip?: string
  type?: LoadingType
  size?: LoadingSize
  radius?: string | number
  color?: string
  hideIcon?: boolean
  fullscreen?: boolean
  background?: string
}

type LoadingRenderOptions = Omit<LoadingDirectiveOptions, 'loading'>

interface LoadingElement extends HTMLElement {
  [INSTANCE_KEY]?: {
    container: HTMLElement
    options: LoadingRenderOptions
    restorePosition: boolean
    releaseBodyLock?: () => void
    fullscreen: boolean
    previousBusy: string | null
  }
}

const DirectiveLoading = defineComponent({
  props: ['options'],
  setup(props) {
    return () =>
      h(
        Loading,
        {
          ...props.options,
          loading: true,
        },
        {
          // Force the same content/overlay/body rendering branch used by
          // <mp-loading :loading="true">...</mp-loading> without moving DOM
          // nodes that are owned by the host component.
          default: () => h('span', { class: 'mp-loading-directive__placeholder', 'aria-hidden': 'true' }),
        },
      )
  },
})

function getAppContext(instance: unknown) {
  return (instance as (ComponentPublicInstance & { $?: { appContext?: object } }) | null)?.$?.appContext
}

function isLoading(value: boolean | LoadingDirectiveOptions) {
  return typeof value === 'boolean' ? value : value.loading
}

function getOptions(value: boolean | LoadingDirectiveOptions): LoadingRenderOptions {
  if (typeof value === 'boolean') {
    return {}
  }
  const { loading: _, ...options } = value
  return options
}

function mountLoading(el: LoadingElement, binding: DirectiveBinding<boolean | LoadingDirectiveOptions>) {
  const options = reactive<LoadingRenderOptions>(getOptions(binding.value))
  const document = el.ownerDocument
  const container = document.createElement('div')
  // The overlay is inside the host: consume clicks before they reach Card/ancestors.
  container.addEventListener(
    'click',
    (event) => {
      event.preventDefault()
      event.stopPropagation()
    },
    true,
  )
  const fullscreen = options.fullscreen === true
  const restorePosition =
    !fullscreen &&
    !el.classList.contains('mp-loading-parent--relative') &&
    document.defaultView?.getComputedStyle(el).position === 'static'

  container.className = fullscreen ? 'mp-loading-directive mp-loading-directive--fullscreen' : 'mp-loading-directive'
  if (options.background) {
    container.style.setProperty('--mp-loading-overlay-background-color', options.background)
  }

  const vnode = h(DirectiveLoading, { options })
  vnode.appContext = getAppContext(binding.instance) as typeof vnode.appContext
  render(vnode, container)

  const releaseBodyLock = fullscreen ? acquireBodyLock(document) : undefined
  if (fullscreen) {
    document.body.appendChild(container)
  } else {
    if (restorePosition) {
      el.classList.add('mp-loading-parent--relative')
    }
    el.appendChild(container)
  }

  const previousBusy = el.getAttribute('aria-busy')
  el.setAttribute('aria-busy', 'true')
  el[INSTANCE_KEY] = { container, options, restorePosition, releaseBodyLock, fullscreen, previousBusy }
}

function unmountLoading(el: LoadingElement) {
  const state = el[INSTANCE_KEY]
  if (!state) {
    return
  }

  render(null, state.container)
  state.container.remove()
  if (state.restorePosition) {
    el.classList.remove('mp-loading-parent--relative')
  }
  state.releaseBodyLock?.()
  if (el.getAttribute('aria-busy') === 'true') {
    if (state.previousBusy === null) {
      el.removeAttribute('aria-busy')
    } else {
      el.setAttribute('aria-busy', state.previousBusy)
    }
  }
  el[INSTANCE_KEY] = undefined
}

export const vLoading: Directive<LoadingElement, boolean | LoadingDirectiveOptions> = {
  mounted(el, binding) {
    if (isLoading(binding.value)) {
      mountLoading(el, binding)
    }
  },
  updated(el, binding) {
    if (isLoading(binding.value) && !el[INSTANCE_KEY]) {
      mountLoading(el, binding)
    } else if (!isLoading(binding.value)) {
      unmountLoading(el)
    } else if (el[INSTANCE_KEY]) {
      const options = getOptions(binding.value)
      if (el[INSTANCE_KEY].fullscreen !== (options.fullscreen === true)) {
        unmountLoading(el)
        mountLoading(el, binding)
        return
      }
      const current = el[INSTANCE_KEY].options
      for (const key of Object.keys(current)) {
        delete current[key as keyof LoadingRenderOptions]
      }
      Object.assign(current, options)
      if (options.background) {
        el[INSTANCE_KEY].container.style.setProperty('--mp-loading-overlay-background-color', options.background)
      } else {
        el[INSTANCE_KEY].container.style.removeProperty('--mp-loading-overlay-background-color')
      }
    }
  },
  unmounted: unmountLoading,
  getSSRProps() {
    return {}
  },
}
