# Platforms and compatibility

Cedar targets desktop applications; Maple targets mobile applications. Choose by interaction model and information density rather than shrinking a desktop viewport for mobile devices. Check `peerDependencies` before installation and verify behavior in your target browsers.

## Vue Version Compatibility

Cedar and Maple target **Vue 3.3 and later** for continuous compatibility verification, and develop against Vue 3.5. The UI package keeps a `3` Vue peer range; on Vue 3.2, generated ID associations can diverge if async components resolve in a different order on the server and client. Vue 3.0 and 3.1 are not verified.

When Cedar Table must render pre-filtered rows during initial SSR, pass columns via the `:columns` array prop with `filterable.defaultFilteredValue`. Declaring columns through `<c-table-column>` child components does not guarantee pre-filtered rows in server HTML.

## Server-Rendered Overlays (SSR Teleport)

When rendering an initially open Dialog, Message, or ActionSheet mounted to the default `body` target, pass a render context to `renderToString(app, context)`. If you assemble the HTML document manually, insert `context.teleports?.body ?? ''` immediately after the opening `<body>` tag and before your application root container (e.g. `#app`), preserving all HTML and comment anchors. Appending teleported markup after the application root can cause client hydration to create a duplicate overlay and leave the server backdrop intercepting clicks.

## Package Format & Modern Bundlers

`@maple-design/ui-vue` and its companion workspace packages follow the mainstream **ESM-First (`"type": "module"`) dual-package architecture**, unified across both the Vue and React component libraries:

| Aspect | Published Artifact | Details |
| --- | --- | --- |
| Module boundary | `"type": "module"` | Standard modern Node.js and bundler ESM semantics |
| ESM entry (`import`) | `es/**/*.js` | Preserves native `import` / `export` module graph for fine-grained tree-shaking |
| CommonJS entry (`require`) | `lib/**/*.cjs` | Ready for Node.js CJS scripts, Jest, and legacy CJS tooling |
| TypeScript declarations | `types-generated/**/*.d.ts` + `*.d.cts` | Dual declaration pairs supporting `moduleResolution: "bundler"`, `"node16"`, and `"nodenext"` |
| Browser UMD | `umd/maple.js` | Direct `<script>` / CDN (`unpkg` / `jsDelivr`) bundle |
| JavaScript target | `ES2019` | Optional chaining (`?.`) and nullish coalescing (`??`) are pre-transpiled before publish |

### Modern Bundler Compatibility Matrix

All modern bundlers below natively resolve `package.json` `exports` conditions and `"type": "module"` with **zero extra module configuration** (see [Import on demand](/en-US/guide/import-on-demand/) for auto-import resolver setup):

| Bundler / Framework | Recommended Version | `exports` & Tree-Shaking | On-Demand Plugin Entry |
| --- | --- | --- | --- |
| **Vite** | 5.x / 6.x / 8.x | Native | `unplugin-vue-components/vite` |
| **Rsbuild** | 1.x+ | Native | `unplugin-vue-components/rspack` (in `tools.rspack.plugins`) |
| **Rspack CLI** | 1.x+ | Native | `unplugin-vue-components/rspack` |
| **Webpack 5 / Vue CLI 5** | 5.x+ | Native | `unplugin-vue-components/webpack` |
| **Nuxt** | 3.x+ | Native (including SSR) | `unplugin-vue-components/vite` or `/webpack` |
| **Rollup / Rolldown** | Rollup 4+ / Rolldown | Native | `unplugin-vue-components/rollup` |

## Legacy Webpack 4 / Vue CLI 4 Configuration

Webpack 4 (and `@vue/cli-service@4`) predates the Node.js `package.json` `exports` specification and has two legacy limitations:

1. **No `package.json` `exports` resolution**: Webpack 4 falls back to top-level `module` (`es/index.js`) or `main` (`lib/index.cjs`) and cannot resolve public subpaths such as `@maple-design/ui-vue/style` or `@maple-design/ui-vue/button/style` without aliases.
2. **Strict `.mjs` / `.cjs` extension and Acorn syntax handling**: Default `resolve.extensions` omits `.cjs`, and Webpack 4's parser rejects ES2020+ syntax in third-party dependencies.

Add the following configuration to your existing build setup without downgrading the component library.

### Option 1: Vue CLI 4 (`vue.config.js`)

For existing Vue 3 projects running on `@vue/cli-service@4` (Vue CLI already configures `vue-loader`, CSS loaders, and Vue compile-time feature flags automatically):

```js
// playground-ignore
// vue.config.js
const path = require('path')

const uiRoot = path.dirname(require.resolve('@maple-design/ui-vue/package.json'))
const iconsRoot = path.dirname(require.resolve('@maple-design/icons-vue/style.css'))

module.exports = {
  // Transpile modern syntax in dependencies through Vue CLI's Babel pipeline if needed
  transpileDependencies: [/@maple-design/],
  configureWebpack: {
    resolve: {
      extensions: ['.mjs', '.js', '.cjs', '.json', '.vue'],
      alias: {
        // Exact style aliases must precede the package prefix alias
        '@maple-design/ui-vue/style$': path.join(uiRoot, 'es/maple.css'),
        '@maple-design/ui-vue/reset.css$': path.join(uiRoot, 'reset/index.css'),
        '@maple-design/ui-vue/utilities/style$': path.join(uiRoot, 'es/utilities/style/index.js'),
        '@maple-design/ui-vue': path.join(uiRoot, 'es'),
        '@maple-design/icons-vue/style.css$': path.join(iconsRoot, 'style.css'),
        '@maple-design/icons-vue': path.join(iconsRoot, 'es'),
      },
    },
    module: {
      rules: [
        {
          test: /\.[cm]?js$/,
          include: /node_modules[\\/]@maple-design/,
          type: 'javascript/auto',
        },
      ],
    },
  },
}
```

### Option 2: Standalone Webpack 4 (`webpack.config.js`)

For custom Webpack 4 setups without Vue CLI. Merge the fields below into your existing `webpack.config.js` while keeping your project's `entry`, `output`, `vue-loader`, and CSS loaders:

```js
// playground-ignore
// webpack.config.js (compatibility fields to merge into your existing config)
const path = require('path')
const webpack = require('webpack')

const uiRoot = path.dirname(require.resolve('@maple-design/ui-vue/package.json'))
const iconsRoot = path.dirname(require.resolve('@maple-design/icons-vue/style.css'))

module.exports = {
  resolve: {
    extensions: ['.mjs', '.js', '.cjs', '.json', '.vue'],
    alias: {
      '@maple-design/ui-vue/style$': path.join(uiRoot, 'es/maple.css'),
      '@maple-design/ui-vue/reset.css$': path.join(uiRoot, 'reset/index.css'),
      '@maple-design/ui-vue/utilities/style$': path.join(uiRoot, 'es/utilities/style/index.js'),
      '@maple-design/ui-vue': path.join(uiRoot, 'es'),
      '@maple-design/icons-vue/style.css$': path.join(iconsRoot, 'style.css'),
      '@maple-design/icons-vue': path.join(iconsRoot, 'es'),
    },
  },
  module: {
    rules: [
      {
        test: /\.[cm]?js$/,
        include: /node_modules[\\/]@maple-design/,
        type: 'javascript/auto',
        use: {
          loader: 'babel-loader',
          options: {
            presets: [['@babel/preset-env', { modules: false }]],
          },
        },
      },
    ],
  },
  plugins: [
    // Only required in raw custom Webpack setups; Vite, Rsbuild, and Vue CLI inject Vue 3 flags automatically
    new webpack.DefinePlugin({
      __VUE_OPTIONS_API__: JSON.stringify(true),
      __VUE_PROD_DEVTOOLS__: JSON.stringify(false),
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false),
    }),
  ],
}
```

### Key Configuration Notes

- **Order of `resolve.alias` entries**: Webpack 4 evaluates aliases in declaration order. Placing exact `$`-anchored stylesheet aliases (`@maple-design/ui-vue/style$`) before the prefix alias (`@maple-design/ui-vue` -> `es/`) enables root imports, `@maple-design/ui-vue/button`, and `@maple-design/ui-vue/button/style` subpaths simultaneously with full ESM tree-shaking.
- **Role of `type: 'javascript/auto'`**: Allows Webpack 4 to interoperate cleanly between `"type": "module"` ESM files and CommonJS dependencies without strict ESM export errors.
- **About `DefinePlugin` `__VUE_*__` flags**: These are Vue 3's own compile-time feature flags (not specific to Maple). Vite, Rsbuild, and Vue CLI define them automatically; you only need `DefinePlugin` in handwritten Webpack configurations bundling `vue.runtime.esm-bundler.js`.

[LLM documentation](/en-US/guide/llms/) · [Cedar](https://cedar.show/vue/en-US/) · [Maple](https://maple.show)
