# 平台选择与兼容性

Cedar 面向桌面应用，Maple 面向移动应用。请根据交互方式和信息密度选择平台，不以视口缩放替代移动端适配。接入前请核对所安装包的 `peerDependencies`，并在目标浏览器中完成验证。

## Vue 版本兼容性

Cedar 与 Maple 以 **Vue 3.3 及以上版本**作为持续兼容验证目标，开发环境使用 Vue 3.5。UI 包的 `peerDependencies` 保持为 `3`；在 Vue 3.2 下，若异步组件在服务端与客户端的解析完成顺序不同，生成的 ID 可能关联到不同节点；Vue 3.0 与 3.1 不在验证范围内。

Cedar Table 在 SSR 首屏需要输出默认筛选结果时，请通过 `:columns` 数组声明列并配置 `filterable.defaultFilteredValue`；使用 `<c-table-column>` 模板子组件声明列时不保证服务端首屏直接输出筛选后的行。

## 弹层的服务端渲染（SSR Teleport）

Dialog、Message、ActionSheet 等弹层组件在首屏打开并使用默认挂载目标 `body` 时，请将渲染上下文传给 `renderToString(app, context)`。若由应用自行拼接 HTML 文档，请在 `<body>` 起始标签之后、应用根节点（如 `#app`）之前插入 `context.teleports?.body ?? ''`，并完整保留其中的 HTML 与注释锚点；若追加在应用根节点之后，客户端水合（Hydration）时可能重复创建第二份弹层并导致原遮罩残留。

## 模块规范与现代构建工具

`@maple-design/ui-vue` 与配套子包统一遵循主流的 **ESM-First（`"type": "module"`）双格式发布规范**，与 React 体系保持一致：

| 维度 | 产物约定 | 说明 |
| --- | --- | --- |
| 包模块边界 | `"type": "module"` | 遵循现代 Node.js 与打包器标准语义 |
| ESM 入口（`import`） | `es/**/*.js` | 保留原生 `import` / `export` 模块图，支持精确按需 Tree Shaking |
| CommonJS 入口（`require`） | `lib/**/*.cjs` | 供 Node.js CJS 脚本、Jest 或旧版工具链直接 `require()` |
| 类型声明 | `types-generated/**/*.d.ts` + `*.d.cts` | 双声明配对，兼容 `moduleResolution: "bundler"` / `"node16"` / `"nodenext"` |
| 浏览器 UMD | `umd/maple.js` | 供 `<script>` 标签或 CDN（unpkg / jsDelivr）直引 |
| JavaScript 语法目标 | `ES2019` | 发布前已转译可选链（`?.`）与空值合并（`??`） |

### 主流构建工具支持矩阵

以下现代构建工具均原生支持 `package.json` 的 `exports` 条件导出与 `"type": "module"`，**零额外模块兼容配置**即可直接工作（按需自动引入插件配置见[按需引入](/zh-CN/guide/import-on-demand/)）：

| 构建工具 / 框架 | 推荐版本 | `exports` 与 Tree Shaking | 按需插件适配入口 |
| --- | --- | --- | --- |
| **Vite** | 5.x / 6.x / 8.x | 原生支持 | `unplugin-vue-components/vite` |
| **Rsbuild** | 1.x+ | 原生支持 | `unplugin-vue-components/rspack`（配于 `tools.rspack.plugins`） |
| **Rspack CLI** | 1.x+ | 原生支持 | `unplugin-vue-components/rspack` |
| **Webpack 5 / Vue CLI 5** | 5.x+ | 原生支持 | `unplugin-vue-components/webpack` |
| **Nuxt** | 3.x+ | 原生支持（含 SSR） | `unplugin-vue-components/vite` 或 `/webpack` |
| **Rollup / Rolldown** | Rollup 4+ / Rolldown | 原生支持 | `unplugin-vue-components/rollup` |

## Webpack 4 / Vue CLI 4 存量工程兼容配置

Webpack 4（及基于 Webpack 4 的 `@vue/cli-service@4`）发布于 Node.js `package.json` `exports` 规范普及之前，存在两项历史限制：

1. **不识别 `package.json` 的 `exports` 字段**：只会回退读取顶层 `module`（`es/index.js`）或 `main`（`lib/index.cjs`），无法自动解析 `@maple-design/ui-vue/style`、`@maple-design/ui-vue/button/style` 等公开子路径。
2. **对 `.mjs` / `.cjs` 扩展名及新语法限制严格**：默认 `resolve.extensions` 不含 `.cjs`，且内置 Acorn 解析器不支持依赖包中的 ES2020+ 语法。

存量工程无需降级组件库，只需在现有构建配置中补充以下扩展名、模块类型与子路径别名即可。

### 方式一：Vue CLI 4（`vue.config.js`）

适用于使用 `@vue/cli-service@4` 的存量 Vue 3 项目（Vue CLI 已内置 `vue-loader`、CSS Loader 及 Vue 编译期特性宏，无需重复配置 `DefinePlugin`）：

```js
// playground-ignore
// vue.config.js
const path = require('path')

const uiRoot = path.dirname(require.resolve('@maple-design/ui-vue/package.json'))
const iconsRoot = path.dirname(require.resolve('@maple-design/icons-vue/style.css'))

module.exports = {
  // 若第三方依赖含可选链等现代语法，交由 Vue CLI 的 Babel 管道一并转译
  transpileDependencies: [/@maple-design/],
  configureWebpack: {
    resolve: {
      extensions: ['.mjs', '.js', '.cjs', '.json', '.vue'],
      alias: {
        // 精确样式导出须排在包名前缀 alias 之前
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

### 方式二：原生 Webpack 4（`webpack.config.js`）

适用于未接入 Vue CLI、直接维护 `webpack.config.js` 的自定义 Webpack 4 工程。将以下片段合并到业务现有配置中（保留项目原有的 `entry`、`output`、`vue-loader` 与 CSS Loader）：

```js
// playground-ignore
// webpack.config.js（仅展示需合并的兼容字段）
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
    // 仅原生自定义 Webpack 需要显式注入 Vue 3 编译期特性宏；Vue CLI / Vite / Rsbuild 已内置，无需添加
    new webpack.DefinePlugin({
      __VUE_OPTIONS_API__: JSON.stringify(true),
      __VUE_PROD_DEVTOOLS__: JSON.stringify(false),
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false),
    }),
  ],
}
```

### 配置要点说明

- **为什么精确样式 `alias` 必须写在前面**：Webpack 4 按声明顺序匹配 `resolve.alias`。先匹配带 `$` 结尾的精确路径（如 `@maple-design/ui-vue/style$`），再将 `@maple-design/ui-vue` 映射到 `es/` 目录，即可同时打通根入口、`@maple-design/ui-vue/button` 与 `@maple-design/ui-vue/button/style` 按需子路径，并保持完整的 ESM Tree Shaking。
- **`type: 'javascript/auto'` 的作用**：解除 Webpack 4 对 `.mjs` / `"type": "module"` 包与 CommonJS 依赖混用时的严格导出校验报错。
- **关于 `DefinePlugin` 中的 `__VUE_*__` 宏**：这是 Vue 3 官方要求的打包期 Tree Shaking 特性开关（与组件库本身无关）。Vite、Rsbuild 和 Vue CLI 均已自动注入；仅在手写原生 Webpack 配置且使用 `vue.runtime.esm-bundler.js` 时才需配置，用于消除控制台 Feature Flag 警告并裁剪未使用的 Vue 运行时代码。

[LLM documentation](/zh-CN/guide/llms/) · [Cedar](https://cedar.show/vue/zh-CN/) · [Maple](https://maple.show)
