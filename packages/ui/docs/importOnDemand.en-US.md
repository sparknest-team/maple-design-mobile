# Import on demand

This guide covers automatic on-demand imports, manual subpath imports, and full imports across **Vite**, **Rsbuild**, **Rspack**, **Webpack 5 / Vue CLI 5**, and **Rollup / Rolldown**, along with icons, directives, function APIs, TypeScript types, and stylesheets. Read [Quick start](/en-US/guide/quickstart/) first if you have not installed the package yet; for legacy Webpack 4 / Vue CLI 4 setups, see [Platforms and compatibility](/en-US/guide/platform/).

## Automatic On-Demand Imports (Recommended)

Maple maintains `@maple-design/resolver-vue`. Combined with `unplugin-vue-components` and `unplugin-auto-import`, components, standalone SVG icons, directives, function APIs, and component styles used in your templates and scripts are resolved automatically at build time.

```shell
# playground-ignore
pnpm add -D @maple-design/resolver-vue unplugin-auto-import unplugin-vue-components
```

### Vite

```ts
// playground-ignore
// vite.config.ts
import { MapleResolver } from '@maple-design/resolver-vue'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [MapleResolver()],
    }),
    Components({
      resolvers: [MapleResolver()],
    }),
  ],
})
```

### Rsbuild

Rsbuild is powered by Rspack under the hood. Register the `/rspack` plugins via `tools.rspack.plugins` in `rsbuild.config.ts`:

```ts
// playground-ignore
// rsbuild.config.ts
import { MapleResolver } from '@maple-design/resolver-vue'
import { defineConfig } from '@rsbuild/core'
import { pluginVue } from '@rsbuild/plugin-vue'
import AutoImport from 'unplugin-auto-import/rspack'
import Components from 'unplugin-vue-components/rspack'

export default defineConfig({
  plugins: [pluginVue()],
  tools: {
    rspack: {
      plugins: [
        AutoImport({
          resolvers: [MapleResolver()],
        }),
        Components({
          resolvers: [MapleResolver()],
        }),
      ],
    },
  },
})
```

### Rspack CLI

When using `@rspack/cli` directly, add the `/rspack` plugins in `rspack.config.mjs` (or `rspack.config.ts`):

```js
// playground-ignore
// rspack.config.mjs
import { MapleResolver } from '@maple-design/resolver-vue'
import { defineConfig } from '@rspack/cli'
import AutoImport from 'unplugin-auto-import/rspack'
import Components from 'unplugin-vue-components/rspack'
import { VueLoaderPlugin } from 'vue-loader'

export default defineConfig({
  plugins: [
    new VueLoaderPlugin(),
    AutoImport({
      resolvers: [MapleResolver()],
    }),
    Components({
      resolvers: [MapleResolver()],
    }),
  ],
})
```

### Webpack 5 / Vue CLI 5

Webpack 5 and Vue CLI 5 (`@vue/cli-service@^5`) natively support `package.json` `exports` conditions and dual-package resolution. Use the `/webpack` plugin entries:

```js
// playground-ignore
// webpack.config.js (Webpack 5)
const AutoImport = require('unplugin-auto-import/webpack')
const Components = require('unplugin-vue-components/webpack')
const { MapleResolver } = require('@maple-design/resolver-vue')

module.exports = {
  plugins: [
    AutoImport.default({
      resolvers: [MapleResolver()],
    }),
    Components.default({
      resolvers: [MapleResolver()],
    }),
  ],
}
```

For Vue CLI 5, register the same plugins under `configureWebpack.plugins` in `vue.config.js`:

```js
// playground-ignore
// vue.config.js (Vue CLI 5)
const AutoImport = require('unplugin-auto-import/webpack')
const Components = require('unplugin-vue-components/webpack')
const { MapleResolver } = require('@maple-design/resolver-vue')

module.exports = {
  configureWebpack: {
    plugins: [
      AutoImport.default({
        resolvers: [MapleResolver()],
      }),
      Components.default({
        resolvers: [MapleResolver()],
      }),
    ],
  },
}
```

### Rollup / Rolldown

When bundling sub-packages or micro-frontend modules, use the `/rollup` plugin entries (and mark host-shared `vue` as `external`):

```js
// playground-ignore
// rollup.config.mjs
import { MapleResolver } from '@maple-design/resolver-vue'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/rollup'
import Components from 'unplugin-vue-components/rollup'

export default {
  external: ['vue'],
  plugins: [
    vue(),
    AutoImport({
      resolvers: [MapleResolver()],
    }),
    Components({
      resolvers: [MapleResolver()],
    }),
  ],
}
```

### Template Usage and Generated Imports

Once configured in any of the bundlers above, use components and icons directly in templates without manual imports:

```vue
<template>
  <mp-button status="primary">Confirm</mp-button>
  <mp-icon :size="24">
    <m-icon-info-circle-fill />
  </mp-icon>
</template>
```

The resolver emits canonical public subpath imports at compile time:

```ts
// playground-ignore
import { IconInfoCircleFill } from '@maple-design/icons-vue/icon-info-circle-fill'
import { _ButtonComponent, _IconComponent } from '@maple-design/ui-vue'
import '@maple-design/ui-vue/button/style'
import '@maple-design/ui-vue/icon/style'
```

Standalone SVG icons inherit `currentColor` and require no extra icon CSS; the `mp-icon` container loads `@maple-design/ui-vue/icon/style` on demand.

### Dynamic Icon Names and Explicit Registration

`<mp-icon name="info-circle-fill" />` only looks up icons explicitly registered on the Vue application so it never pulls the full icon catalog automatically. Register only the icons needed dynamically:

```ts
// playground-ignore
// main.ts
import { createApp } from 'vue'
import { IconInfoCircleFill, IconWarning } from '@maple-design/icons-vue'
import App from './App.vue'

const app = createApp(App)
app.component('IconInfoCircleFill', IconInfoCircleFill)
app.component('IconWarning', IconWarning)
app.mount('#app')
```

If your application truly needs arbitrary dynamic icon names, you can register the entire catalog explicitly (note that this bundles all icons):

```ts
// playground-ignore
import * as Icons from '@maple-design/icons-vue'

for (const [name, component] of Object.entries(Icons)) {
  if (name.startsWith('Icon')) app.component(name, component)
}
```

### Using SVG Icons Directly

Every SVG icon in `@maple-design/icons-vue` is a standalone tree-shakeable Vue component:

```vue
<script setup lang="ts">
import { IconDelete, IconPlus, IconSearch, IconShareFill } from '@maple-design/icons-vue'
</script>

<template>
  <IconPlus style="width: 1em; height: 1em; margin-right: 8px" />
  <IconShareFill style="width: 1em; height: 1em; margin-right: 8px" />
  <IconDelete style="width: 1em; height: 1em; margin-right: 8px" />
  <IconSearch style="width: 1em; height: 1em; margin-right: 8px" />
</template>
```

Standalone SVG icons support `size`, `color`, `rotate`, and `spin` directly; wrap them with `mp-icon` when you want unified container alignment or hit-area sizing.

### Function APIs and Directives

The same `MapleResolver()` instance resolves imperative APIs such as `Message`, `Dialog`, and `ImagePreview` for `unplugin-auto-import` and injects their stylesheets automatically:

```ts
// playground-ignore
Message.success('Saved successfully')
```

It also resolves `v-ripple`, `v-lazy`, `v-hover`, and `v-mp-loading` automatically (the loading directive uses the `mp-` prefix to avoid collisions with other libraries). Pass `MapleResolver({ autoImport: false })` or `MapleResolver({ directives: false })` if you need to disable either behavior.

## Manual On-Demand Imports

Without auto-import plugins, import named components from the root entry or public subpaths alongside their component styles. Modern bundlers tree-shake unused ESM exports automatically:

```vue
<script setup lang="ts">
import { IconInfoCircleFill } from '@maple-design/icons-vue/icon-info-circle-fill'
import { Button } from '@maple-design/ui-vue'
import '@maple-design/ui-vue/button/style'
</script>

<template>
  <Button status="primary">Confirm</Button>
  <IconInfoCircleFill :size="24" />
</template>
```

> **Avoid `babel-plugin-import` internal directory concatenation**: Legacy plugins such as `babel-plugin-import` rewrite imports into hardcoded physical directories like `@maple-design/ui-vue/lib/button` or `@maple-design/ui-vue/es/button`. Bypassing `package.json` `exports` causes `ERR_PACKAGE_PATH_NOT_EXPORTED` in modern bundlers (Webpack 5, Rspack, Rsbuild, Vite) or pulls CommonJS files that disable ESM tree-shaking. Always use official public subpaths (`@maple-design/ui-vue/button` and `@maple-design/ui-vue/button/style`) or `MapleResolver()`.

## Full Import

Full import registers all Maple UI components and directives with the complete stylesheet, suitable for rapid prototypes or internal apps insensitive to bundle size:

```ts
// playground-ignore
// main.ts
import { createApp } from 'vue'
import Maple from '@maple-design/ui-vue'
import '@maple-design/ui-vue/style'
import App from './App.vue'

createApp(App).use(Maple).mount('#app')
```

Standalone SVG icons are not globally registered by the UI package; continue importing them explicitly or through `MapleResolver()`.

## TypeScript Configuration

Include the generated declaration files from `unplugin-vue-components` and `unplugin-auto-import` in `tsconfig.json`:

```json
{
  "include": ["src", "components.d.ts", "auto-imports.d.ts"]
}
```

`@maple-design/ui-vue` ships paired `.d.ts` (ESM) and `.d.cts` (CommonJS) declarations, resolving out of the box under `"moduleResolution": "bundler"`, `"node16"`, and `"nodenext"`.

## Style Control

- **Disable duplicate per-component styles**: When `@maple-design/ui-vue/style` is already loaded globally, set `MapleResolver({ importStyle: false })`.
- **Design tokens and semantic utilities in on-demand projects**: To use `--mp-*` CSS variables or built-in color utilities (such as `mp-content-primary` and `mp-surface-raised`) without loading the full component stylesheet, import the lightweight foundation entry once:
  ```ts
  // playground-ignore
import '@maple-design/ui-vue/utilities/style'
  ```
- **Optional CSS reset**: Component styles do not reset global HTML elements or `body` typography. Import `reset.css` explicitly if your application needs normalize rules:
  ```ts
  // playground-ignore
import '@maple-design/ui-vue/reset.css'
  ```
