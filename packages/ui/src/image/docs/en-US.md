# Image

Single and grouped previews default to body-mounted viewport overlays. Only explicit `:popup-container="false"` renders inline and requires a positioned, sized parent. Only the active image's load/error settles its loading indicator; returning to a cached image does not leave the spinner visible.

Closing the preview, changing the image or changing looping cancels pending movement. Deactivation or unmounting stops movement; reactivation uses the current image.

## Basic examples

### Basic usage

Set `src` to render an image with preview enabled.

```demo
../example/demos/basic.vue
```

## Image presentation and states

### Fit mode


Use `object-fit` to control how the image fills its box.

```demo
../example/demos/fit-mode.vue
```

### Captions and additional content

Compare caption and extra-slot placement independently of previews, loading and failures.

<details>
<summary>Configuration details and limits</summary>

#### Caption

Use `title`, `description` and `footer-position` to place the caption.

#### Extra footer

Use the `extra` slot to add custom footer content.

</details>

```demo
../example/demos/content-comparison.en-US.vue
```

### Error state

The example uses corrupt inline image data to exercise decode errors without requesting a missing HTTP resource.

Failed images show the default error state, or a custom `error` slot.

```demo
../example/demos/error.en-US.vue
```

### Loading

Use `showLoader` for the default loading UI, or the `loader` slot for a custom / progressive placeholder.

```demo
../example/demos/loader.en-US.vue
```

### Lazy load and fallback

`lazy` uses native `loading="lazy"`; `fallback-src` is used when loading fails.

```demo
../example/demos/lazy.vue
```

## Preview entries and groups

### Disable preview


`preview-disabled` prevents opening preview on click.

```demo
../example/demos/disable-preview.vue
```

### Preview entry

Configure embedded preview with `preview-src`, `v-model:open` and `preview-props`.

```demo
../example/demos/preview-entry.en-US.vue
```

### Single preview

`ImagePreview` takes a single `src` and handles zoom, rotate, drag and fullscreen.

```demo
../example/demos/component-preview.en-US.vue
```

### Imperative preview

The imperative API returns the same handle for single and multiple images.

```demo
../example/demos/imperative-preview.en-US.vue
```

### Use local paths

In `.vue` files, Vue components are not processed like native `img` tags, so image assets need to be imported manually.
Here is how different bundlers handle it.

#### Vite

Automatic preprocessing with [@vitejs/plugin-vue](https://github.com/vitejs/vite/tree/main/packages/plugin-vue#asset-url-handling).

```ts
// playground-ignore
// vite.config.js
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue({
      template: {
        transformAssetUrls: {
          'mp-image': ['src'],
        },
      },
    }),
  ],
})
```

```html
<!-- playground-ignore -->
<template>
  <mp-image src="../../assets/logo.png" />
</template>
```

Or import separately

```html
<!-- playground-ignore -->
<script setup>
  import logo from '../../assets/logo.png'
</script>

<template>
  <mp-image :src="logo" />
</template>
```

#### Webpack

```html
<!-- playground-ignore -->
<template>
  <mp-image :src="require('../../assets/logo.png')" />
</template>
```

### Preview group

`ImagePreviewGroup` collects child Image nodes and owns the shared preview state.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Previous/next preview navigation, horizontal keys and swipes follow reading direction without reversing the value array. Direction changes cancel unfinished gestures while preserving the current image, zoom and rotation. Images and zoomed drag coordinates are not mirrored automatically. Image indices retain LTR numeric display.

```demo
../example/demos/preview-group.vue
```

### Data-driven group

You can also pass `images` and open the preview with a button.

```demo
../example/demos/component-preview-group.en-US.vue
```

## Preview customization and interaction

### Ripple and inline


`ripple` adds a click wave; set `block` to `false` to render inline.

```demo
../example/demos/ripple.vue
```

### Close on overlay

Use `preview-props.overlayClosable` to close preview when clicking outside the image. Enabled on the left, disabled on the right. Clicking the image itself never closes it.

```demo
../example/demos/overlay-closable.vue
```

### Keep footer on error

`hide-footer="never"` keeps the footer visible when loading fails.

```demo
../example/demos/hide-footer-never.en-US.vue
```

### Custom preview

The close icon, indicator and action area can all be customized.

```demo
../example/demos/preview-features.en-US.vue
```

### Size, radius and position

`width` / `height`, `radius` and `object-position` control size, corners and crop position.

```demo
../example/demos/presentation.vue
```

### Popup container

Mount the preview into a specified node with `preview-props.popupContainer`.

```demo
../example/demos/preview-popup-container.vue
```

## Lifecycle

### PreviewGroup track lifecycle

```demo
../example/demos/en-US/track-lifecycle.vue
```

Preview long press500ms and double-tap recognition320ms are interaction policy, not CSS duration/close delay. Release/move/close/source replacement/deactivation/disposal invalidate stale timers; consumed callbacks cannot replay. Inactive/disposed input entries are inert. Deactivation detaches keyboard/mode observation, releases capture and clears moving; activation reads current mode and accepts fresh gestures. Scoped17 each/full Cedar35/Maple87 pass using controlled timers/MQL/events, not native touch/browser/OS proof. PreviewGroup track scheduling remains separately pending; no API/token change.

Display images with captions, loading fallback and preview. Example groups match Cedar.

### Preview Interaction Lifecycle

```demo
../example/demos/en-US/controller-lifecycle.vue
```

## Image-preview group indexing

`modelValue/defaultValue` start at `0`. `open(index = 0)` and `to(index)` use the same zero-based index; invalid/noninteger values are ignored. `prev()/next()` retain this indexing at loop boundaries. Model events are `update:modelValue(index)`; navigation emits `change(index, previousIndex)`, while external assignments do not. Long press emits `long-press(index)`; the indicator slot receives `{ index, length }` (while the default indicator text displays 1-based human numbering such as `1 / 4`), and the `extra` and `actions` scoped slots receive `{ url, index }`.

Root `class` and `style` merge with the Image wrapper. Use `img-props.class/style` to `style` the inner image. Preview `open-change` is a Vue notification event: each state transition emits once, `.once` uses Vue event semantics, and returned Promises do not control loading. The typed `onOpenChange` listener uses this same event path.

## Dynamic presigned URL resolution and download interception

For private object storage (OSS / S3 / MinIO temporary presigned URLs) and custom download takeovers (`fetch` Blob streams or mobile JSBridge album saves), `Image`, `ImagePreview`, `ImagePreviewGroup`, and `previewImage` follow the unified closed-loop separation of `resolveUrl` (pure address resolution), `beforeDownload` (async pre-action guard), and `download` (pure post-action notification):

1. **Keep raw source fields pure strings**: `src`, `preview-src`, and `images` remain pure strings (`string | undefined`) so controlled form models stay serializable JSON. Use `preview-src` to separate lightweight thumbnail `src` URLs from high-resolution preview originals.
2. **On-demand `resolveUrl`, modal reuse, and single 403 refresh**:
   - `context.action` (`'thumbnail' | 'preview' | 'download'`, plus 0-based `index` on `ImagePreviewGroup` and `previewImage`) distinguishes thumbnail rendering, full-screen previewing, and download signing:
   - **Zero extra request when an initial short-lived URL exists**: the initial URL renders immediately, valid resolved preview URLs are reused across modal close/reopen cycles without redundant requests, and `resolveUrl` is called once only if loading fails (e.g., an expired 403 signature) before falling back to `fallback-src` or the error state.
   - **On-demand resolution when `src` is omitted (e.g., `fileKey`-only records)**: `Image` resolves `'thumbnail'` on mount (or upon viewport intersection when `lazy` is enabled and `IntersectionObserver` is available), resolves `'preview'` when opening a preview or switching group slides, and resolves `'download'` right when the download action is clicked.
   - In child-collection mode, `ImagePreviewGroup` prioritizes handlers (`resolveUrl`, `beforeDownload`, `onDownload`) registered by the active child `Image` and falls back to group-level props.
3. **Separate `beforeDownload` async guard from pure `download` notification**:
   - Clicking the built-in toolbar `download` action locks the button while pending, resolves the latest URL via `resolveUrl({ ..., action: 'download' })`, and runs `beforeDownload({ url, ... })`.
   - `beforeDownload` accepts `boolean | void | Promise<boolean | void>`: returning `false` or rejecting vetoes or takes over the download (e.g., custom Blob filename save or JSBridge save), skipping the built-in `<a download>` trigger and **suppressing** the `download` event so analytics are never falsely reported; returning `true` or `undefined` runs the built-in download and emits `@download` purely for state sync and analytics.
   - **Cross-origin `<a download>` note**: Browsers ignore the native `download` attribute on cross-origin URLs when the image server does not send `Content-Disposition: attachment` (the built-in programmatic `<a>` sets `target="_blank" rel="noopener noreferrer"` so it opens in a new tab instead of navigating away from the current page). When downloading from cross-origin object storage without `Content-Disposition: attachment`, use `beforeDownload` (`fetch -> Blob -> return false`) to save locally.

## API

ImagePreviewGroup binds a zero-based image index through ordinary `v-model`; `defaultValue` initializes the uncontrolled index. Panel opening uses `v-model:open` and `defaultOpen` independently. Programmatic preview options also use modelValue/`defaultValue` and onUpdate:modelValue.

### Image Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| src | string | - | Thumbnail source |
| preview-src | string | - | Preview URL, falling back to src |
| fallback-src | string | - | One fallback after a source error |
| width | string \| number | - | Root width; numbers are px |
| height | string \| number | - | Root height; numbers are px |
| object-fit | 'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down' | fill | Image fitting mode |
| object-position | string | 50% 50% | Native object position |
| radius | string \| number | 0 | Root border radius |
| alt | string | - | Image alternative text; empty is preserved |
| title | string | - | Image title and footer title |
| description | string | - | Footer text and alt fallback |
| load-description | string | - | Last alt fallback |
| hide-footer | boolean \| 'never' | false | Hide footer, or show it in every load state |
| footer-position | 'inner' \| 'outer' | inner | Footer position |
| footer-class | string \| array \| object | - | Footer classes |
| lazy | boolean | false | Use native image lazy loading |
| img-props | ImgHTMLAttributes | - | Thumbnail element attributes |
| previewed-img-props | ImgHTMLAttributes | - | Single preview image attributes |
| show-loader | boolean | false | Show default loader while loading |
| ripple | boolean | false | Enable ripple |
| block | boolean | true | Render block layout |
| preview-disabled | boolean | false | Disable image preview |
| open | boolean | `-` | Controlled standalone preview state Supports `v-model:open`. |
| default-open | boolean | false | Initial uncontrolled preview state |
| preview-props | `Partial<ImagePreviewProps>` | - | Standalone preview options |
| popup-container | string \| HTMLElement \| false | body | Preview mount target |
| resolve-url | `(context: { src?: string; action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - | On-demand or 403 single-retry URL resolver (`'thumbnail' \| 'preview' \| 'download'`) |
| before-download | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - | Async guard before preview download; returning `false` or rejecting aborts built-in download and suppresses `download` |

### Image Events

| Event | Description | Arguments |
| --- | --- | --- |
| update:open | Preview state request | open: boolean |
| open-change | Preview state request | open: boolean |
| click | Image activation | event: Event |
| load | Image resource loaded | event: Event |
| error | Image resource failed | event: Event |
| download | Pure post-action notification after built-in download completes | `context: { url: string \| undefined }` |

### Image Slots

| Slot | Description | Scope |
| --- | --- | --- |
| extra | Footer content | - |
| placeholder | Loading placeholder; takes precedence over loader | - |
| loader | Custom loading indicator | - |
| error | Error content | - |
| error-icon | Default error icon replacement | - |
| preview-actions | Standalone preview toolbar extra actions | - |

### Imperative preview

`imagePreview(url | url[] | options)` returns a unified handle exposing open/close/prev/next/to/reset/zoomTo/zoomIn/zoomOut/rotateLeft/rotateRight/toggleFullscreen.

### ImagePreview Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| src | string | - | Preview image URL |
| open | boolean | `-` | Controlled preview state Supports `v-model:open`. |
| default-open | boolean | false | Initial uncontrolled state |
| interaction | 'auto' \| 'desktop' \| 'touch' | auto | Interaction mode |
| popup-container | string \| HTMLElement \| false | body | Preview mount target |
| lock-scroll | boolean | true | Lock background scrolling |
| closable | boolean | true | Show separate close button |
| overlay-closable | boolean | true | Allow backdrop to close |
| esc-to-close | boolean | true | Allow Escape to close |
| image-prevent-default | boolean | false | Prevent image context menu |
| default-scale | number | 1 | Initial and reset scale |
| min-scale | number | 0.5 | Lower scale bound |
| max-scale | number | 8 | Upper scale bound |
| scale-step | number | 0.5 | Zoom increment |
| wheel-zoom | boolean | desktop | Enable wheel zoom; automatic when omitted |
| keyboard | boolean | desktop | Enable preview keyboard shortcuts |
| draggable | boolean | true | Enable pointer gestures |
| keep-drag-offset | boolean | false | Keep offset when scale returns to 1 or less |
| show-toolbar | boolean | true | Show toolbar and its actions slot |
| actions-layout | ImagePreviewActionName[] | desktop defaults / touch [] | Ordered toolbar actions |
| previewed-img-props | ImgHTMLAttributes | - | Preview image element attributes |
| resolve-url | `(context: { src?: string; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - | On-demand or 403 single-retry URL resolver (`'preview' \| 'download'`) |
| before-download | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - | Async guard before download; locks the button while pending, and aborts when returning `false` or rejecting |

When `images` is omitted or `undefined`, the group collects previewable child Images in DOM order; updating a child URL preserves its identity and position. An explicitly supplied array is the source, and `[]` means no images. Set it back to `undefined` to resume child collection. In array mode use the group `open` / `to` methods to select an image; child Images do not map themselves to array indices.

Public indices start at 0. The displayed index is clamped when data shrinks, and child reordering preserves the selected image identity. A controlled `modelValue` receives an update request when adjustment is needed; its owner can accept or reject it. No preview content is shown when the list is empty; the open state remains, so content may reappear when images return.

A previewable image exposes a named button action supporting Tab, Enter and Space. When preview closes, focus is restored to its opener when possible if focus is still in the preview or has fallen to the document body. The action is absent when preview is disabled or the image has failed. Explicit `alt=""` stays empty; a previewable decorative image still has a separately named preview action. When `alt` is omitted, `imgProps.alt`, `description`, then `loadDescription` supply the fallback.

When keyboard shortcuts are enabled, only the topmost preview handles arrow keys and Space. Inputs, editable regions and other interactive controls retain their own key behavior.

### ImagePreviewGroup Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| open | boolean | `-` | Controlled preview state Supports `v-model:open`. |
| default-open | boolean | false | Initial uncontrolled state |
| interaction | 'auto' \| 'desktop' \| 'touch' | auto | Interaction mode |
| popup-container | string \| HTMLElement \| false | body | Preview mount target |
| lock-scroll | boolean | true | Lock background scrolling |
| closable | boolean | true | Show separate close button |
| overlay-closable | boolean | true | Allow backdrop to close |
| esc-to-close | boolean | true | Allow Escape to close |
| image-prevent-default | boolean | false | Prevent image context menu |
| default-scale | number | 1 | Initial and reset scale |
| min-scale | number | 0.5 | Lower scale bound |
| max-scale | number | 8 | Upper scale bound |
| scale-step | number | 0.5 | Zoom increment |
| wheel-zoom | boolean | desktop | Enable wheel zoom; automatic when omitted |
| keyboard | boolean | desktop | Enable preview keyboard shortcuts |
| draggable | boolean | true | Enable pointer gestures |
| keep-drag-offset | boolean | false | Keep offset when scale returns to 1 or less |
| show-toolbar | boolean | true | Show toolbar and its actions slot |
| actions-layout | ImagePreviewActionName[] | desktop defaults / touch [] | Ordered toolbar actions |
| images | string[] | - | Explicit images; undefined collects children, [] is empty |
| model-value | number | `-` | Controlled image index, starting at 0 Supports `v-model`. |
| default-value | number | 0 | Initial image index, starting at 0 |
| loop | boolean | false | Wrap when navigating |
| resolve-url | `(context: { src?: string; index: number; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - | On-demand or 403 single-retry URL resolver with 0-based `index` and `'preview' \| 'download'` |
| before-download | `(context: { url: string \| undefined; index: number }) => boolean \| void \| Promise<boolean \| void>` | - | Async guard before download (`{ url, index }`); returning `false` or rejecting aborts built-in download |

### ImagePreviewGroup Events

| Event | Description | Arguments |
| --- | --- | --- |
| update:open | Preview state request | open: boolean |
| open-change | Preview state request | open: boolean |
| update:modelValue | Image index request | index: number |
| change | Image index change request | index: number, previousIndex: number |
| open / opened | Open transition start / end | - |
| close / closed | Close transition start / end | - |
| key-escape | Escape notification | - |
| long-press | Long press notification | index: number |
| download | Pure post-action notification after built-in download completes | `context: { url: string \| undefined; index: number }` |

### ImagePreviewGroup Methods

| Method | Description |
| --- | --- |
| open(index = 0) | Request open at a 0-based image index |
| close() | Request close |
| prev() / next() | Navigate one image |
| to(index) | Navigate to a 0-based image index |
| reset() | Reset current preview transforms |
| zoomTo(scale) | Set finite scale within bounds |
| zoomIn() / zoomOut() | Change scale by scale-step |
| rotateLeft() / rotateRight() | Rotate by 90 degrees |
| toggleFullscreen() | Toggle fullscreen; returns the browser Promise or undefined when unsupported |

### ImagePreviewGroup Slots

| Slot | Description | Scope |
| --- | --- | --- |
| default | Child images | - |
| close-icon | Separate close button icon | - |
| indicator | Image count display | { index, length } |
| extra | Extra preview content | { url, index } |
| actions | Additional toolbar actions | { url, index } |

### ImagePreview Options

| Prop | Description | Type | Default |
| --------------------- | ----------------------------------------- | ------------------------- | ------- |
| `images` | Preview image URL array or one image URL | _string[] \| string_ | `[]` |
| `model-value` | Zero-based index from which the image preview starts | _number_ | `0` |
| `scaleStep` | Scale increment per action | _number_ | `0.5` |
| `closable` | Show the close button | _boolean_ | `true` |
| `escToClose` | Whether to support keyboard ESC to close the image-preview | _boolean_ | `true` |
| `loop` | Whether to loop | _boolean_ | `false` |
| `lockScroll` | Lock scroll | _boolean_ | `true` |
| `imagePreventDefault` | Whether to disable the default behavior of images | _boolean_ | `false` |
| `resolveUrl` | Dynamic URL resolver receiving 0-based `index` and `'preview' \| 'download'` (`index: 0` for single image) | _(context: { src?: string; index: number; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>_ | `-` |
| `beforeDownload` | Async guard before download (`index: 0` for single image) | _(context: { url: string \| undefined; index: number }) => boolean \| void \| Promise<boolean \| void>_ | `-` |
| `onDownload` | Pure post-action callback after built-in download (`index: 0` for single image) | _(context: { url: string \| undefined; index: number }) => void_ | `-` |
| `onChange` | The callback function when switching images, the callback parameter is the current 0-based index | _(index: number, previousIndex: number) => void_ | `-` |
| `onOpen` | Callback when image-preview is turned on | _() => void_ | `-` |
| `onOpened` | Callback at the end of the animation that opened image-preview | _() => void_ | `-` |
| `onClose` | Callback when image-preview is closed | _() => void_ | `-` |
| `onClosed` | Callback at the end of the animation that closes the image-preview | _() => void_ | `-` |
| `onLongPress` | The callback function when long pressing an image, the callback parameter is the current 0-based index | _(index: number) => void_ | `-` |
| `onKeyEscape` | Triggered when click keyboard ESC | _() => void_ | `-` |

### ImagePreview Events

| Event | Description | Arguments |
| --- | --- | --- |
| update:open | Preview state request | open: boolean |
| open-change | Preview state request | open: boolean |
| open / opened | Open transition start / end | - |
| close / closed | Close transition start / end | - |
| key-escape | Escape notification | - |
| long-press | Long press notification | - |
| prev / next | Navigation requests | - |
| download | Pure post-action notification after built-in download completes | `context: { url: string \| undefined }` |

### ImagePreview Slots

| Slot | Description | Scope |
| --- | --- | --- |
| image | Replace the preview image | { src, scale, rotate, translateX, translateY, moving, previewedImgProps } |
| actions | Additional toolbar actions | - |
| close-icon | Separate close button icon | - |
| overlay | Preview overlay content | - |
| extra | Extra preview content | - |

### ImagePreview Methods

| Method | Description |
| --- | --- |
| open() | Request open |
| close() | Request close |
| reset() | Reset scale, rotation and offset |
| zoomTo(scale) | Set finite scale within bounds |
| zoomIn() / zoomOut() | Change scale by scale-step |
| rotateLeft() / rotateRight() | Rotate by 90 degrees |
| toggleFullscreen() | Toggle fullscreen; returns the browser Promise or undefined when unsupported |

`Image.showPreview()` requests the current image preview. The `imagePreview`, `previewImage`, and `ImagePreviewFn` service accepts a URL, URL array, or options and returns `ImagePreviewExpose | undefined` (for example during SSR). Its handle offers the 12 Group operations; paging operations have no effect for a single image. The service also exposes `close()`, `setDefaultOptions()`, and `resetDefaultOptions()`. A call such as `imagePreview({ closable: true })` uses the images configured by `setDefaultOptions()`. A nonempty `images` list or a `src` URL on the call overrides those images. When both are supplied, the list takes precedence. Native `lazy` is browser-scheduled and does not promise automatic retries.

Scale parameters must be finite and positive; invalid min/max/default/step values fall back to 0.5/8/1/0.5. If max is below min it resolves to min. Initial and reset scales are clamped, changes to bounds clamp the current value, and `zoomTo` ignores nonfinite input. `close` in `actionsLayout` is a toolbar action, independent of the separate button controlled by `closable`.

### Image Methods

| Method | Description |
| --- | --- |
| showPreview() | Request the current image preview when available |

### ImagePreviewAction Slots

| Slot | Description | Scope |
| --- | --- | --- |
| default | Action button content | - |

## Types

```ts
import {
  Image,
  ImagePreview,
  ImagePreviewGroup,
  ImagePreviewAction,
  type ImageProps,
  type ImageInstance,
  type ImagePreviewProps,
  type ImagePreviewInstance,
  type ImagePreviewGroupProps,
  type ImagePreviewGroupInstance,
  type ImagePreviewActionInstance,
  type ImagePreviewOptions,
  type ImagePreviewUserOptions,
  type ImagePreviewExpose,
} from '@maple-design/ui-vue'
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-image-preview-arrow-background-color` | `rgba(38, 38, 38, 0.92)` | `background-color` |
| `--mp-image-preview-arrow-background-color-hover` | `rgba(56, 56, 56, 0.96)` | `background-color` |
| `--mp-image-preview-arrow-color` | `#fff` | `color` |
| `--mp-image-preview-close-icon-right` | `14px` | `inset-inline-end` |
| `--mp-image-preview-close-icon-top` | `14px` | `top` |
| `--mp-image-preview-swipe-indicators-padding` | `16px 0` | `padding` |
| `--mp-image-preview-swipe-indicators-text-color` | `#ddd` | `color` |
| `--mp-image-preview-zoom-container-background-color` | `#000` | `background`, `background-color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-image-preview-arrow-background-color: rgba(38, 38, 38, 0.92);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
