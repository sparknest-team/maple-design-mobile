# Browser Adaptation

### Browser compatibility and acceptance

Maple primarily targets mobile environments: the latest two stable iOS Safari and Android Chrome versions, plus the Android System WebView, WeChat and embedded app browsers used by the product. Minimum OS and engine versions require native-device evidence; an Android OS version or desktop mobile emulation is insufficient.

Viewport conversion and desktop touch emulation address layout and input modes. Native acceptance additionally covers touch gestures, IME/autofill, software keyboards, popup positioning and scroll locking, orientation/address-bar changes, safe areas, file upload and camera entry points. Automated Chromium/Firefox/WebKit results are recorded separately from native Safari, WeChat and app WebView acceptance.

At the repository root, run `pnpm check:compatibility`, create the native template with `pnpm compatibility:native:init`, and validate native evidence with `pnpm check:compatibility:release`. The shared policy lives in the sibling design-ui repository at `standards/browser-compatibility.md`. Environments without evidence remain pending.


### Intro

The component library provides mobile and desktop adaptations,
scheme `touch-emulator` is used for mobile terminal adaptation,
scheme `touch-emulator` is used for mobile terminal adaptation.

### Mobile Adaptation

#### CSS Unit Adaptation

The component library design is based on the `375px` width design draft.
It is recommended to use [postcss-px-to-viewport](https://github.com/evrone/postcss-px-to-viewport) to convert `px` units into `vw` units to achieve mobile terminal adaptation.
Create `postcss.config.js` under the `Webpack/Vite` project root path And do the following configuration `375px -> 100vw`.

```shell
# playground-ignore
# npm
npm i postcss-px-to-viewport -D

# yarn
yarn add postcss-px-to-viewport -D

# pnpm
pnpm add postcss-px-to-viewport -D
```

```js
// playground-ignore
// postcss.config.js
module.exports = {
  plugins: {
    'postcss-px-to-viewport': {
      viewportWidth: 375,
      unitPrecision: 6,
      unitToConvert: 'px',
      viewportUnit: 'vmin',
      fontViewportUnit: 'vmin',
      propList: ['*'],
    }
  }
}
```

#### Theme Unit Adaptation (Viewport)

Because the theme is mounted at runtime and is not affected by postcss, the component library provides a utility tool `Themes.toViewport` for adaptation. The theme returned by the function will use the `375px -> 100vmin` rule by default.

```js
import { Themes } from '@maple-design/ui-vue'

const viewportTheme = Themes.toViewport(Themes.default.dark)
```

You can also make changes to the conversion rules

```js
import { Themes } from '@maple-design/ui-vue'

const viewportTheme = Themes.toViewport(Themes.default.dark, {
  // defaults 375
  viewportWidth: 750,
  // defaults 'vmin'
  viewportUnit: 'vw',
  // defaults 6
  unitPrecision: 4,
})
```

#### Theme Unit Adaptation (Rem)

Similar to the Viewport solution

```js
import { Themes } from '@maple-design/ui-vue'

const remTheme = Themes.toRem(Themes.default.dark)
```

Or customize

```js
import { Themes } from '@maple-design/ui-vue'

const viewportTheme = Themes.toRem(Themes.default.dark, {
  // defaults 16
  rootFontSize: 32,
  // defaults 6
  unitPrecision: 4,
})
```

### Desktop Adaptation

Because component library interaction events are developed using `touch` events, `mouse` events on the desktop side are not supported.
It is recommended to use `@maple-design/touch-emulator-vue` to translate primary desktop mouse drags into single-finger `touch` events.

Built-in environment detection and conflict protection:
- **Skips native mobile & DevTools mobile emulation**: Automatically skips native mobile browsers and browser DevTools mobile touch emulation, and dynamically pauses/resumes when DevTools mobile emulation is toggled without reloading.
- **Iframe and element exclusion**: Supports `skipIframe` (`true`, a CSS selector such as `'#mobile'`, or a predicate) as well as `data-no-touch-simulate` / `data-touch-emulator="off"` on `<iframe>`, `<html>`, or specific elements.
- **Deduplication & third-party coexistence**: Shares a global singleton across duplicate imports and yields automatically when another touch emulator (such as `@vant/touch-emulator`) already dispatches synthetic touch events.

```shell
# playground-ignore
# npm
npm i @maple-design/touch-emulator-vue
# yarn
yarn add @maple-design/touch-emulator-vue
# pnpm
pnpm add @maple-design/touch-emulator-vue
```

```js
// playground-ignore
import '@maple-design/touch-emulator-vue'
```

## App / WebView safe area

See [SafeArea and App Integration](/en-US/components/safe-area/) for native overrides, explicit zero, consumption boundaries, portals and keyboard limitations.
