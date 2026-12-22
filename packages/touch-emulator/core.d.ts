export type SkipIframeOption = boolean | string | ((target: Window) => boolean)

export interface TouchEmulatorOptions {
  /**
   * Window host to attach mouse-to-touch emulation listeners to.
   * @default globalThis.window
   */
  target?: Window
  /**
   * Force mouse-to-touch emulation even on native touch or mobile-emulated environments
   * and ignore iframe / container opt-outs.
   * @default false
   */
  force?: boolean
  /**
   * Skip touch emulation inside iframes:
   * - `true`: skip inside any iframe (`window.self !== window.top` or `window.frameElement`)
   * - `string`: skip when same-origin `window.frameElement` matches the CSS selector (e.g. `'#mobile'`)
   * - `(target) => boolean`: custom predicate returning `true` to skip
   * @default false
   */
  skipIframe?: SkipIframeOption
  /**
   * Automatically pause/resume mouse-to-touch emulation when browser DevTools
   * toggles mobile touch simulation without requiring a page reload.
   * @default true
   */
  autoAdapt?: boolean
}

export declare function resolveHostWindow(target?: Window): Window
export declare function isMobileEnvironment(target?: Window): boolean
export declare function isInIframe(target?: Window, matcher?: SkipIframeOption): boolean
export declare function shouldEmulateTouch(options?: TouchEmulatorOptions): boolean
export declare function installTouchEmulator(options?: TouchEmulatorOptions): () => void
export declare function installAutoTouchEmulator(options?: TouchEmulatorOptions): () => void
export declare function uninstallTouchEmulator(target?: Window): void
export declare function isTouchEmulatorInstalled(target?: Window): boolean
