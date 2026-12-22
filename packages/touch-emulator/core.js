const REGISTRY_KEY = Symbol.for('maple.touch-emulator')
const AUTO_TOKEN = Symbol.for('maple.touch-emulator.auto')
const COARSE_QUERY = '(hover: none) and (pointer: coarse)'
const FINE_QUERY = '(any-hover: hover) and (any-pointer: fine)'
const TRUSTED_TOUCH_GUARD_MS = 500

function hasOptOutAttribute(element) {
  if (!element || typeof element.hasAttribute !== 'function') {
    return false
  }
  if (element.hasAttribute('data-no-touch-simulate') && element.getAttribute('data-no-touch-simulate') !== 'false') {
    return true
  }
  const mode = typeof element.getAttribute === 'function' ? element.getAttribute('data-touch-emulator') : null
  return mode === 'false' || mode === 'off' || mode === 'disabled' || mode === '0'
}

function isOptedOutContainer(target) {
  try {
    if (hasOptOutAttribute(target.frameElement)) {
      return true
    }
  } catch {
    // Cross-origin frameElement access is restricted in some environments.
  }
  const doc = target.document
  return Boolean(doc && (hasOptOutAttribute(doc.documentElement) || hasOptOutAttribute(doc.body)))
}

function isOptedOutEventTarget(event, stopRoot) {
  if (typeof event.composedPath === 'function') {
    for (const node of event.composedPath()) {
      if (hasOptOutAttribute(node)) {
        return true
      }
      if (node === stopRoot) {
        break
      }
    }
    return false
  }
  let node = event.target
  while (node && node !== stopRoot) {
    if (hasOptOutAttribute(node)) {
      return true
    }
    node = node.parentNode
  }
  return false
}

function resolveEventOrigin(event) {
  if (typeof event.composedPath === 'function') {
    const first = event.composedPath()[0]
    if (first && typeof first.dispatchEvent === 'function') {
      return first
    }
  }
  return event.target
}

export function resolveHostWindow(target = globalThis.window) {
  if (!target) {
    return target
  }
  let current = target
  try {
    while (current.__POWERED_BY_WUJIE__ && current.parent && current.parent !== current) {
      void current.parent.document
      current = current.parent
    }
  } catch {
    // Cross-origin parent access is restricted; remain on current window.
  }
  try {
    const realWin = current.document?.documentElement?.ownerDocument?.defaultView ?? current.document?.defaultView
    if (realWin && typeof realWin.addEventListener === 'function') {
      return realWin
    }
  } catch {
    // Custom test targets may restrict document access.
  }
  return current
}

export function isMobileEnvironment(target = globalThis.window) {
  const host = resolveHostWindow(target)
  if (!host) {
    return false
  }
  const coarseOnly = host.matchMedia?.(COARSE_QUERY)
  if (coarseOnly?.matches) {
    return true
  }
  const hasTouchCap = 'ontouchstart' in host || (host.navigator?.maxTouchPoints ?? 0) > 0
  if (!hasTouchCap) {
    return false
  }
  const finePointer = host.matchMedia?.(FINE_QUERY)
  if (finePointer) {
    return !finePointer.matches
  }
  return true
}

export function isInIframe(target = globalThis.window, matcher = true) {
  const host = resolveHostWindow(target)
  if (!host || !matcher) {
    return false
  }
  if (typeof matcher === 'function') {
    return Boolean(matcher(host))
  }
  let frameElement = null
  let nested = false
  try {
    frameElement = host.frameElement ?? null
    nested = (host.self ?? host) !== (host.top ?? host) || Boolean(frameElement)
  } catch {
    nested = true
  }
  if (typeof matcher === 'string') {
    return Boolean(frameElement && typeof frameElement.matches === 'function' && frameElement.matches(matcher))
  }
  return nested
}

export function shouldEmulateTouch({ target = globalThis.window, force = false, skipIframe = false } = {}) {
  const host = resolveHostWindow(target)
  if (!host) {
    return false
  }
  if (force) {
    return true
  }
  if (isOptedOutContainer(host)) {
    return false
  }
  if (skipIframe && isInIframe(host, skipIframe)) {
    return false
  }
  return !isMobileEnvironment(host)
}

function createTouchList(touch) {
  const items = touch ? [touch] : []
  return Object.assign(items, {
    item(index) {
      return this[index] ?? null
    },
    identifiedTouch(id) {
      return this.find((entry) => entry.identifier === id) ?? null
    },
  })
}

function bindMediaQuery(mql, listener) {
  if (!mql) {
    return () => {}
  }
  if (typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', listener)
    return () => mql.removeEventListener('change', listener)
  }
  if (typeof mql.addListener === 'function') {
    mql.addListener(listener)
    return () => mql.removeListener(listener)
  }
  return () => {}
}

function createController(target) {
  const consumers = new Map()
  const mouseRoot = target.document ?? target
  const EventCtor = target.Event ?? globalThis.Event
  const ownEvents = new WeakSet()

  let domAttached = false
  let unbindMedia = null
  let origin
  let last
  let externalTouchInTask = false
  let externalTouchResetTimer
  let externalMouseSequence = false
  let lastTrustedTouchTime = 0

  const hasForcedConsumer = () => Array.from(consumers.values()).some((opt) => Boolean(opt.force))
  const hasActiveConsumer = () => Array.from(consumers.values()).some((opt) => shouldEmulateTouch({ ...opt, target }))

  function clearExternalTaskFlag() {
    externalTouchInTask = false
    if (externalTouchResetTimer !== undefined) {
      clearTimeout(externalTouchResetTimer)
      externalTouchResetTimer = undefined
    }
  }

  function dispatch(type, mouse, active) {
    const touch = {
      identifier: 1,
      target: origin,
      clientX: mouse.clientX,
      clientY: mouse.clientY,
      pageX: mouse.pageX,
      pageY: mouse.pageY,
      screenX: mouse.screenX,
      screenY: mouse.screenY,
    }
    const event = new EventCtor(type, { bubbles: true, cancelable: true, composed: true })
    const activeList = createTouchList(active ? touch : undefined)
    Object.assign(event, {
      touches: activeList,
      targetTouches: activeList,
      changedTouches: createTouchList(touch),
      altKey: Boolean(mouse.altKey),
      ctrlKey: Boolean(mouse.ctrlKey),
      metaKey: Boolean(mouse.metaKey),
      shiftKey: Boolean(mouse.shiftKey),
    })
    ownEvents.add(event)
    if (!origin.dispatchEvent(event) && mouse.cancelable && typeof mouse.preventDefault === 'function') {
      mouse.preventDefault()
    }
  }

  function onObservedTouchStart(event) {
    if (ownEvents.has(event)) {
      return
    }
    if (event.isTrusted) {
      lastTrustedTouchTime = Date.now()
    }
    externalTouchInTask = true
    if (externalTouchResetTimer !== undefined) {
      clearTimeout(externalTouchResetTimer)
    }
    externalTouchResetTimer = setTimeout(() => {
      externalTouchInTask = false
      externalTouchResetTimer = undefined
    }, 0)
  }

  function onObservedTouchEnd(event) {
    if (ownEvents.has(event)) {
      return
    }
    if (event.isTrusted) {
      lastTrustedTouchTime = Date.now()
    }
    if (!event.touches || event.touches.length === 0) {
      clearExternalTaskFlag()
    }
  }

  function start(event) {
    if (origin || event.button !== 0 || event.sourceCapabilities?.firesTouchEvents) {
      return
    }
    if (!hasForcedConsumer() && !hasActiveConsumer()) {
      detachDom()
      return
    }
    if (
      !hasForcedConsumer() &&
      lastTrustedTouchTime > 0 &&
      Date.now() - lastTrustedTouchTime < TRUSTED_TOUCH_GUARD_MS
    ) {
      return
    }
    if (externalTouchInTask) {
      clearExternalTaskFlag()
      externalMouseSequence = true
      return
    }
    if (!hasForcedConsumer() && isOptedOutEventTarget(event, mouseRoot)) {
      return
    }
    const nextOrigin = resolveEventOrigin(event)
    if (!nextOrigin || typeof nextOrigin.dispatchEvent !== 'function') {
      return
    }
    externalMouseSequence = false
    origin = nextOrigin
    last = event
    dispatch('touchstart', event, true)
  }

  function move(event) {
    if (externalMouseSequence || !origin) {
      return
    }
    if (typeof origin.dispatchEvent !== 'function') {
      origin = undefined
      last = undefined
      return
    }
    last = event
    dispatch('touchmove', event, true)
  }

  function end(event) {
    if (externalMouseSequence) {
      if (event.button === 0) {
        externalMouseSequence = false
      }
      return
    }
    if (!origin || event.button !== 0) {
      return
    }
    dispatch('touchend', event, false)
    origin = undefined
    last = undefined
  }

  function cancel() {
    externalMouseSequence = false
    clearExternalTaskFlag()
    if (!origin) {
      return
    }
    if (typeof origin.dispatchEvent === 'function' && last) {
      dispatch('touchcancel', last, false)
    }
    origin = undefined
    last = undefined
  }

  const windowListeners = {
    touchstart: onObservedTouchStart,
    touchend: onObservedTouchEnd,
    touchcancel: onObservedTouchEnd,
    blur: cancel,
  }
  const mouseListeners = {
    mousedown: start,
    mousemove: move,
    mouseup: end,
  }

  function attachDom() {
    if (domAttached) {
      return
    }
    domAttached = true
    for (const [type, handler] of Object.entries(windowListeners)) {
      target.addEventListener(type, handler, true)
    }
    for (const [type, handler] of Object.entries(mouseListeners)) {
      mouseRoot.addEventListener(type, handler, true)
    }
  }

  function detachDom() {
    if (!domAttached) {
      return
    }
    domAttached = false
    for (const [type, handler] of Object.entries(windowListeners)) {
      target.removeEventListener(type, handler, true)
    }
    for (const [type, handler] of Object.entries(mouseListeners)) {
      mouseRoot.removeEventListener(type, handler, true)
    }
    cancel()
  }

  function syncMediaWatcher() {
    const needsWatch =
      consumers.size > 0 &&
      Array.from(consumers.values()).some(
        (opt) => !opt.force && opt.autoAdapt !== false && !(opt.skipIframe && isInIframe(target, opt.skipIframe)),
      )
    if (needsWatch && !unbindMedia && typeof target.matchMedia === 'function') {
      const onMediaChange = () => sync()
      const unbindCoarse = bindMediaQuery(target.matchMedia(COARSE_QUERY), onMediaChange)
      const unbindFine = bindMediaQuery(target.matchMedia(FINE_QUERY), onMediaChange)
      unbindMedia = () => {
        unbindCoarse()
        unbindFine()
      }
    } else if (!needsWatch && unbindMedia) {
      unbindMedia()
      unbindMedia = null
    }
  }

  function sync() {
    if (consumers.size === 0) {
      destroy()
      return
    }
    if (hasActiveConsumer()) {
      attachDom()
    } else {
      detachDom()
    }
    syncMediaWatcher()
  }

  function add(token, options) {
    if (token === AUTO_TOKEN) {
      if (consumers.size > 0) {
        return () => remove(AUTO_TOKEN)
      }
    } else if (consumers.size === 1 && consumers.has(AUTO_TOKEN)) {
      consumers.delete(AUTO_TOKEN)
    }
    consumers.set(token, options)
    sync()
    let removed = false
    return () => {
      if (removed) {
        return
      }
      removed = true
      remove(token)
    }
  }

  function remove(token) {
    if (!consumers.delete(token)) {
      return
    }
    if (consumers.size === 0) {
      destroy()
    } else {
      sync()
    }
  }

  function destroy() {
    consumers.clear()
    if (unbindMedia) {
      unbindMedia()
      unbindMedia = null
    }
    detachDom()
    if (target[REGISTRY_KEY] === controller) {
      delete target[REGISTRY_KEY]
    }
  }

  const controller = {
    version: 2,
    isActive: () => domAttached,
    add,
    remove,
    destroy,
  }

  target[REGISTRY_KEY] = controller
  return controller
}

function getOrCreateController(target) {
  const existing = target[REGISTRY_KEY]
  if (existing && typeof existing.add === 'function') {
    return existing
  }
  return createController(target)
}

export function installAutoTouchEmulator(options = {}) {
  const { target = globalThis.window, force = false, skipIframe = false, autoAdapt = true } = options
  const host = resolveHostWindow(target)
  if (!host || typeof host.addEventListener !== 'function') {
    return () => {}
  }
  return getOrCreateController(host).add(AUTO_TOKEN, { force, skipIframe, autoAdapt })
}

export function installTouchEmulator(options = {}) {
  const { target = globalThis.window, force = false, skipIframe = false, autoAdapt = true } = options
  const host = resolveHostWindow(target)
  if (!host || typeof host.addEventListener !== 'function') {
    return () => {}
  }
  const token = Symbol('maple.touch-emulator.consumer')
  return getOrCreateController(host).add(token, { force, skipIframe, autoAdapt })
}

export function uninstallTouchEmulator(target = globalThis.window) {
  const host = resolveHostWindow(target)
  const existing = host?.[REGISTRY_KEY]
  if (existing && typeof existing.destroy === 'function') {
    existing.destroy()
  }
}

export function isTouchEmulatorInstalled(target = globalThis.window) {
  const host = resolveHostWindow(target)
  const existing = host?.[REGISTRY_KEY]
  return Boolean(existing && typeof existing.isActive === 'function' && existing.isActive())
}
