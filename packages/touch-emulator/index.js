import {
  installAutoTouchEmulator,
  installTouchEmulator,
  isInIframe,
  isMobileEnvironment,
  isTouchEmulatorInstalled,
  resolveHostWindow,
  shouldEmulateTouch,
  uninstallTouchEmulator,
} from './core.js'

installAutoTouchEmulator()

export {
  installAutoTouchEmulator,
  installTouchEmulator,
  isInIframe,
  isMobileEnvironment,
  isTouchEmulatorInstalled,
  resolveHostWindow,
  shouldEmulateTouch,
  uninstallTouchEmulator,
}

export default {
  installTouchEmulator,
  uninstallTouchEmulator,
  isTouchEmulatorInstalled,
  resolveHostWindow,
  isMobileEnvironment,
  isInIframe,
  shouldEmulateTouch,
}
