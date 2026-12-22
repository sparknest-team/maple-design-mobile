"use strict";
var MapleTouchEmulator = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // index.js
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default,
    installAutoTouchEmulator: () => installAutoTouchEmulator,
    installTouchEmulator: () => installTouchEmulator,
    isInIframe: () => isInIframe,
    isMobileEnvironment: () => isMobileEnvironment,
    isTouchEmulatorInstalled: () => isTouchEmulatorInstalled,
    resolveHostWindow: () => resolveHostWindow,
    shouldEmulateTouch: () => shouldEmulateTouch,
    uninstallTouchEmulator: () => uninstallTouchEmulator
  });

  // core.js
  var REGISTRY_KEY = /* @__PURE__ */ Symbol.for("maple.touch-emulator");
  var AUTO_TOKEN = /* @__PURE__ */ Symbol.for("maple.touch-emulator.auto");
  var COARSE_QUERY = "(hover: none) and (pointer: coarse)";
  var FINE_QUERY = "(any-hover: hover) and (any-pointer: fine)";
  var TRUSTED_TOUCH_GUARD_MS = 500;
  function hasOptOutAttribute(element) {
    if (!element || typeof element.hasAttribute !== "function") {
      return false;
    }
    if (element.hasAttribute("data-no-touch-simulate") && element.getAttribute("data-no-touch-simulate") !== "false") {
      return true;
    }
    const mode = typeof element.getAttribute === "function" ? element.getAttribute("data-touch-emulator") : null;
    return mode === "false" || mode === "off" || mode === "disabled" || mode === "0";
  }
  function isOptedOutContainer(target) {
    try {
      if (hasOptOutAttribute(target.frameElement)) {
        return true;
      }
    } catch (e) {
    }
    const doc = target.document;
    return Boolean(doc && (hasOptOutAttribute(doc.documentElement) || hasOptOutAttribute(doc.body)));
  }
  function isOptedOutEventTarget(event, stopRoot) {
    if (typeof event.composedPath === "function") {
      for (const node2 of event.composedPath()) {
        if (hasOptOutAttribute(node2)) {
          return true;
        }
        if (node2 === stopRoot) {
          break;
        }
      }
      return false;
    }
    let node = event.target;
    while (node && node !== stopRoot) {
      if (hasOptOutAttribute(node)) {
        return true;
      }
      node = node.parentNode;
    }
    return false;
  }
  function resolveEventOrigin(event) {
    if (typeof event.composedPath === "function") {
      const first = event.composedPath()[0];
      if (first && typeof first.dispatchEvent === "function") {
        return first;
      }
    }
    return event.target;
  }
  function resolveHostWindow(target = globalThis.window) {
    var _a, _b, _c, _d, _e;
    if (!target) {
      return target;
    }
    let current = target;
    try {
      while (current.__POWERED_BY_WUJIE__ && current.parent && current.parent !== current) {
        void current.parent.document;
        current = current.parent;
      }
    } catch (e) {
    }
    try {
      const realWin = (_e = (_c = (_b = (_a = current.document) == null ? void 0 : _a.documentElement) == null ? void 0 : _b.ownerDocument) == null ? void 0 : _c.defaultView) != null ? _e : (_d = current.document) == null ? void 0 : _d.defaultView;
      if (realWin && typeof realWin.addEventListener === "function") {
        return realWin;
      }
    } catch (e) {
    }
    return current;
  }
  function isMobileEnvironment(target = globalThis.window) {
    var _a, _b, _c, _d;
    const host = resolveHostWindow(target);
    if (!host) {
      return false;
    }
    const coarseOnly = (_a = host.matchMedia) == null ? void 0 : _a.call(host, COARSE_QUERY);
    if (coarseOnly == null ? void 0 : coarseOnly.matches) {
      return true;
    }
    const hasTouchCap = "ontouchstart" in host || ((_c = (_b = host.navigator) == null ? void 0 : _b.maxTouchPoints) != null ? _c : 0) > 0;
    if (!hasTouchCap) {
      return false;
    }
    const finePointer = (_d = host.matchMedia) == null ? void 0 : _d.call(host, FINE_QUERY);
    if (finePointer) {
      return !finePointer.matches;
    }
    return true;
  }
  function isInIframe(target = globalThis.window, matcher = true) {
    var _a, _b, _c;
    const host = resolveHostWindow(target);
    if (!host || !matcher) {
      return false;
    }
    if (typeof matcher === "function") {
      return Boolean(matcher(host));
    }
    let frameElement = null;
    let nested = false;
    try {
      frameElement = (_a = host.frameElement) != null ? _a : null;
      nested = ((_b = host.self) != null ? _b : host) !== ((_c = host.top) != null ? _c : host) || Boolean(frameElement);
    } catch (e) {
      nested = true;
    }
    if (typeof matcher === "string") {
      return Boolean(frameElement && typeof frameElement.matches === "function" && frameElement.matches(matcher));
    }
    return nested;
  }
  function shouldEmulateTouch({ target = globalThis.window, force = false, skipIframe = false } = {}) {
    const host = resolveHostWindow(target);
    if (!host) {
      return false;
    }
    if (force) {
      return true;
    }
    if (isOptedOutContainer(host)) {
      return false;
    }
    if (skipIframe && isInIframe(host, skipIframe)) {
      return false;
    }
    return !isMobileEnvironment(host);
  }
  function createTouchList(touch) {
    const items = touch ? [touch] : [];
    return Object.assign(items, {
      item(index) {
        var _a;
        return (_a = this[index]) != null ? _a : null;
      },
      identifiedTouch(id) {
        var _a;
        return (_a = this.find((entry) => entry.identifier === id)) != null ? _a : null;
      }
    });
  }
  function bindMediaQuery(mql, listener) {
    if (!mql) {
      return () => {
      };
    }
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", listener);
      return () => mql.removeEventListener("change", listener);
    }
    if (typeof mql.addListener === "function") {
      mql.addListener(listener);
      return () => mql.removeListener(listener);
    }
    return () => {
    };
  }
  function createController(target) {
    var _a, _b;
    const consumers = /* @__PURE__ */ new Map();
    const mouseRoot = (_a = target.document) != null ? _a : target;
    const EventCtor = (_b = target.Event) != null ? _b : globalThis.Event;
    const ownEvents = /* @__PURE__ */ new WeakSet();
    let domAttached = false;
    let unbindMedia = null;
    let origin;
    let last;
    let externalTouchInTask = false;
    let externalTouchResetTimer;
    let externalMouseSequence = false;
    let lastTrustedTouchTime = 0;
    const hasForcedConsumer = () => Array.from(consumers.values()).some((opt) => Boolean(opt.force));
    const hasActiveConsumer = () => Array.from(consumers.values()).some((opt) => shouldEmulateTouch(__spreadProps(__spreadValues({}, opt), { target })));
    function clearExternalTaskFlag() {
      externalTouchInTask = false;
      if (externalTouchResetTimer !== void 0) {
        clearTimeout(externalTouchResetTimer);
        externalTouchResetTimer = void 0;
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
        screenY: mouse.screenY
      };
      const event = new EventCtor(type, { bubbles: true, cancelable: true, composed: true });
      const activeList = createTouchList(active ? touch : void 0);
      Object.assign(event, {
        touches: activeList,
        targetTouches: activeList,
        changedTouches: createTouchList(touch),
        altKey: Boolean(mouse.altKey),
        ctrlKey: Boolean(mouse.ctrlKey),
        metaKey: Boolean(mouse.metaKey),
        shiftKey: Boolean(mouse.shiftKey)
      });
      ownEvents.add(event);
      if (!origin.dispatchEvent(event) && mouse.cancelable && typeof mouse.preventDefault === "function") {
        mouse.preventDefault();
      }
    }
    function onObservedTouchStart(event) {
      if (ownEvents.has(event)) {
        return;
      }
      if (event.isTrusted) {
        lastTrustedTouchTime = Date.now();
      }
      externalTouchInTask = true;
      if (externalTouchResetTimer !== void 0) {
        clearTimeout(externalTouchResetTimer);
      }
      externalTouchResetTimer = setTimeout(() => {
        externalTouchInTask = false;
        externalTouchResetTimer = void 0;
      }, 0);
    }
    function onObservedTouchEnd(event) {
      if (ownEvents.has(event)) {
        return;
      }
      if (event.isTrusted) {
        lastTrustedTouchTime = Date.now();
      }
      if (!event.touches || event.touches.length === 0) {
        clearExternalTaskFlag();
      }
    }
    function start(event) {
      var _a2;
      if (origin || event.button !== 0 || ((_a2 = event.sourceCapabilities) == null ? void 0 : _a2.firesTouchEvents)) {
        return;
      }
      if (!hasForcedConsumer() && !hasActiveConsumer()) {
        detachDom();
        return;
      }
      if (!hasForcedConsumer() && lastTrustedTouchTime > 0 && Date.now() - lastTrustedTouchTime < TRUSTED_TOUCH_GUARD_MS) {
        return;
      }
      if (externalTouchInTask) {
        clearExternalTaskFlag();
        externalMouseSequence = true;
        return;
      }
      if (!hasForcedConsumer() && isOptedOutEventTarget(event, mouseRoot)) {
        return;
      }
      const nextOrigin = resolveEventOrigin(event);
      if (!nextOrigin || typeof nextOrigin.dispatchEvent !== "function") {
        return;
      }
      externalMouseSequence = false;
      origin = nextOrigin;
      last = event;
      dispatch("touchstart", event, true);
    }
    function move(event) {
      if (externalMouseSequence || !origin) {
        return;
      }
      if (typeof origin.dispatchEvent !== "function") {
        origin = void 0;
        last = void 0;
        return;
      }
      last = event;
      dispatch("touchmove", event, true);
    }
    function end(event) {
      if (externalMouseSequence) {
        if (event.button === 0) {
          externalMouseSequence = false;
        }
        return;
      }
      if (!origin || event.button !== 0) {
        return;
      }
      dispatch("touchend", event, false);
      origin = void 0;
      last = void 0;
    }
    function cancel() {
      externalMouseSequence = false;
      clearExternalTaskFlag();
      if (!origin) {
        return;
      }
      if (typeof origin.dispatchEvent === "function" && last) {
        dispatch("touchcancel", last, false);
      }
      origin = void 0;
      last = void 0;
    }
    const windowListeners = {
      touchstart: onObservedTouchStart,
      touchend: onObservedTouchEnd,
      touchcancel: onObservedTouchEnd,
      blur: cancel
    };
    const mouseListeners = {
      mousedown: start,
      mousemove: move,
      mouseup: end
    };
    function attachDom() {
      if (domAttached) {
        return;
      }
      domAttached = true;
      for (const [type, handler] of Object.entries(windowListeners)) {
        target.addEventListener(type, handler, true);
      }
      for (const [type, handler] of Object.entries(mouseListeners)) {
        mouseRoot.addEventListener(type, handler, true);
      }
    }
    function detachDom() {
      if (!domAttached) {
        return;
      }
      domAttached = false;
      for (const [type, handler] of Object.entries(windowListeners)) {
        target.removeEventListener(type, handler, true);
      }
      for (const [type, handler] of Object.entries(mouseListeners)) {
        mouseRoot.removeEventListener(type, handler, true);
      }
      cancel();
    }
    function syncMediaWatcher() {
      const needsWatch = consumers.size > 0 && Array.from(consumers.values()).some(
        (opt) => !opt.force && opt.autoAdapt !== false && !(opt.skipIframe && isInIframe(target, opt.skipIframe))
      );
      if (needsWatch && !unbindMedia && typeof target.matchMedia === "function") {
        const onMediaChange = () => sync();
        const unbindCoarse = bindMediaQuery(target.matchMedia(COARSE_QUERY), onMediaChange);
        const unbindFine = bindMediaQuery(target.matchMedia(FINE_QUERY), onMediaChange);
        unbindMedia = () => {
          unbindCoarse();
          unbindFine();
        };
      } else if (!needsWatch && unbindMedia) {
        unbindMedia();
        unbindMedia = null;
      }
    }
    function sync() {
      if (consumers.size === 0) {
        destroy();
        return;
      }
      if (hasActiveConsumer()) {
        attachDom();
      } else {
        detachDom();
      }
      syncMediaWatcher();
    }
    function add(token, options) {
      if (token === AUTO_TOKEN) {
        if (consumers.size > 0) {
          return () => remove(AUTO_TOKEN);
        }
      } else if (consumers.size === 1 && consumers.has(AUTO_TOKEN)) {
        consumers.delete(AUTO_TOKEN);
      }
      consumers.set(token, options);
      sync();
      let removed = false;
      return () => {
        if (removed) {
          return;
        }
        removed = true;
        remove(token);
      };
    }
    function remove(token) {
      if (!consumers.delete(token)) {
        return;
      }
      if (consumers.size === 0) {
        destroy();
      } else {
        sync();
      }
    }
    function destroy() {
      consumers.clear();
      if (unbindMedia) {
        unbindMedia();
        unbindMedia = null;
      }
      detachDom();
      if (target[REGISTRY_KEY] === controller) {
        delete target[REGISTRY_KEY];
      }
    }
    const controller = {
      version: 2,
      isActive: () => domAttached,
      add,
      remove,
      destroy
    };
    target[REGISTRY_KEY] = controller;
    return controller;
  }
  function getOrCreateController(target) {
    const existing = target[REGISTRY_KEY];
    if (existing && typeof existing.add === "function") {
      return existing;
    }
    return createController(target);
  }
  function installAutoTouchEmulator(options = {}) {
    const { target = globalThis.window, force = false, skipIframe = false, autoAdapt = true } = options;
    const host = resolveHostWindow(target);
    if (!host || typeof host.addEventListener !== "function") {
      return () => {
      };
    }
    return getOrCreateController(host).add(AUTO_TOKEN, { force, skipIframe, autoAdapt });
  }
  function installTouchEmulator(options = {}) {
    const { target = globalThis.window, force = false, skipIframe = false, autoAdapt = true } = options;
    const host = resolveHostWindow(target);
    if (!host || typeof host.addEventListener !== "function") {
      return () => {
      };
    }
    const token = /* @__PURE__ */ Symbol("maple.touch-emulator.consumer");
    return getOrCreateController(host).add(token, { force, skipIframe, autoAdapt });
  }
  function uninstallTouchEmulator(target = globalThis.window) {
    const host = resolveHostWindow(target);
    const existing = host == null ? void 0 : host[REGISTRY_KEY];
    if (existing && typeof existing.destroy === "function") {
      existing.destroy();
    }
  }
  function isTouchEmulatorInstalled(target = globalThis.window) {
    const host = resolveHostWindow(target);
    const existing = host == null ? void 0 : host[REGISTRY_KEY];
    return Boolean(existing && typeof existing.isActive === "function" && existing.isActive());
  }

  // index.js
  installAutoTouchEmulator();
  var index_default = {
    installTouchEmulator,
    uninstallTouchEmulator,
    isTouchEmulatorInstalled,
    resolveHostWindow,
    isMobileEnvironment,
    isInIframe,
    shouldEmulateTouch
  };
  return __toCommonJS(index_exports);
})();
