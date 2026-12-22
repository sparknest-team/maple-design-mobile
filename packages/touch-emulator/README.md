# @maple-design/touch-emulator-vue

Desktop mouse-to-touch event emulator for Maple Design Mobile Vue.

## Features

- **Automatic mobile & DevTools emulation skip**: Skips native mobile browsers and browser DevTools mobile touch emulation (`(hover: none) and (pointer: coarse)`), and dynamically pauses/resumes if DevTools mobile simulation is toggled without reloading.
- **Touchscreen laptop compatible**: Preserves mouse-drag emulation on desktop touchscreen laptops when a fine hover pointer (`mouse` / `trackpad`) is present, while ignoring native touch gestures.
- **Micro-frontend & Shadow DOM ready**: Penetrates `Proxy` sandboxes (`qiankun`, `Garfish`, `micro-app`), `Wujie` JS iframes, and `ShadowRoot` boundaries without requiring a shared `window` parameter.
- **Third-party coexistence**: Shares a global `Symbol.for('maple.touch-emulator')` singleton across repeated imports and automatically yields when another touch emulator (such as `@vant/touch-emulator`) has already synthesized touch events.

## Usage

```ts
import '@maple-design/touch-emulator-vue'
```

For programmatic control without auto-installation on import, use `@maple-design/touch-emulator-vue/core`:

```ts
import { installTouchEmulator } from '@maple-design/touch-emulator-vue/core'

const uninstall = installTouchEmulator()
```
