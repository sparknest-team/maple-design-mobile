export {
  installAutoTouchEmulator,
  installTouchEmulator,
  isInIframe,
  isMobileEnvironment,
  isTouchEmulatorInstalled,
  resolveHostWindow,
  shouldEmulateTouch,
  uninstallTouchEmulator,
  type SkipIframeOption,
  type TouchEmulatorOptions,
} from './core.js'

declare const _default: {
  installTouchEmulator: typeof import('./core.js').installTouchEmulator
  uninstallTouchEmulator: typeof import('./core.js').uninstallTouchEmulator
  isTouchEmulatorInstalled: typeof import('./core.js').isTouchEmulatorInstalled
  resolveHostWindow: typeof import('./core.js').resolveHostWindow
  isMobileEnvironment: typeof import('./core.js').isMobileEnvironment
  isInIframe: typeof import('./core.js').isInIframe
  shouldEmulateTouch: typeof import('./core.js').shouldEmulateTouch
}

export default _default
