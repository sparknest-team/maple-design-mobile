# Quick start

Start with an existing Vue 3 + Vite project and render a button with explicit imports. See [Import on demand](/en-US/guide/import-on-demand/) for automatic imports and other integration options.

## 1. Install

```shell
# npm
npm i @maple-design/ui-vue @maple-design/icons-vue

# pnpm
pnpm add @maple-design/ui-vue @maple-design/icons-vue
```

## 2. Render a component

Import the button and its styles in `App.vue`:

```vue
<script setup lang="ts">
import { Button } from '@maple-design/ui-vue'
import '@maple-design/ui-vue/button/style'
</script>

<template>
  <Button status="primary">Confirm</Button>
</template>
```

The component style entry includes the required foundation styles. Run your project’s development command to see the button.

## Use a CDN

Save the following as `index.html` and open it in a browser. Click the button to increment the counter.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Maple CDN</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@maple-design/ui-vue@1.8.2/umd/maple.css">
</head>
<body>
  <div id="app">
    <mp-button status="primary" @click="count++">Clicks {{ count }}</mp-button>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/vue@3.5.46/dist/vue.global.prod.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/@maple-design/ui-vue@1.8.2/umd/maple.js"></script>
  <script>
    Vue.createApp({ data: () => ({ count: 0 }) }).use(Maple.default).mount('#app')
  </script>
</body>
</html>
```

UNPKG mirror · [JS](https://unpkg.com/@maple-design/ui-vue@1.8.2/umd/maple.js) · [CSS](https://unpkg.com/@maple-design/ui-vue@1.8.2/umd/maple.css)

## Next steps

- [Import on demand](/en-US/guide/import-on-demand/): configure automatic imports, manual imports or full registration.
- [Defaults and global configuration](/en-US/guide/configuration/): configure component defaults, overlay z-index and ripple behavior.

### Optional global reset

Component styles do not reset page elements or set the `body` font. To opt in to normalize.css, import it in your application entry:

```ts
import '@maple-design/ui-vue/reset.css'
```

Configure fonts, page backgrounds, and global box sizing in your application.
