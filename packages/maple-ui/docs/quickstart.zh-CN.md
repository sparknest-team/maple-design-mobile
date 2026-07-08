# 快速开始

### 介绍

这里为您介绍常见开发模式下接入组件库的最基本方式。

### 安装

#### CDN

`maple.js` 包含组件库的所有样式和逻辑, 引入即可。

```html
<!-- playground-ignore -->
<div id="app"></div>
<script src="https://cdn.jsdelivr.net/npm/vue"></script>
<script src="https://cdn.jsdelivr.net/npm/@maple-design/ui-vue/umd/maple.js"></script>
<script>
  const app = Vue.createApp({
    template: '<mp-button>按钮</mp-button>'
  })
  app.use(Maple).mount('#app')
</script>
```

#### Webpack/Vite

```shell
# playground-ignore
# 通过 npm、yarn 或 pnpm 安装

# npm
npm i @maple-design/ui-vue -S

# yarn
yarn add @maple-design/ui-vue

# pnpm
pnpm add @maple-design/ui-vue
```

```js
// playground-ignore
import App from './App.vue'
import Maple from '@maple-design/ui-vue'
import { createApp } from 'vue'
import '@maple-design/ui-vue/es/style'

createApp(App).use(Maple).mount('#app')
```

### 支持桌面端

`Maple` 是一个移动端优先的组件库，支持桌面端需要安装一个适配器，详情见[浏览器适配](#/zh-CN/browserAdaptation)。

### 选择设计系统

从 3.x 版本开始，Maple 同时支持了 Material Design 2 和 Material Design 3 两种设计系统。

```js
// playground-ignore
// Maple 默认为 Material Design 2 亮色模式
import { Themes, StyleProvider } from '@maple-design/ui-vue'

// Material Design 2 暗色模式
StyleProvider(Themes.dark)
// Material Design 3 亮色模式
StyleProvider(Themes.md3Light)
// Material Design 3 暗色模式
StyleProvider(Themes.md3Dark)
```

```css
// playground-ignore
body {
  transition: background-color .25s, color .25s;
  color: var(--color-text);
  background-color: var(--color-body);
  color-scheme: var(--color-scheme);
}
```

### 在线体验组件

我们提供了网页版的组件编辑器，方便您对组件库的各个组件进行快速上手、在线编辑、分享给他人或是下载代码包本地运行。
您可以点击网页右上角的 `{...}` 图标或是 [这里前往](https://maplejs.org/playground)。