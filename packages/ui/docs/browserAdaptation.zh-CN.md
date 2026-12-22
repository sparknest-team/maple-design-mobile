# 浏览器适配

### 浏览器兼容范围与验收

Maple 以移动端为主要兼容目标：iOS Safari、Android Chrome 最新两个稳定版本，以及业务实际使用的 Android System WebView、微信和 App 内嵌 WebView。具体最低 OS/内核版本须以真机验收记录为准，不能仅凭 Android 系统版本或桌面模拟结果判断。

本页的视口单位转换与桌面触摸模拟解决布局/输入方式适配，不代表浏览器兼容性已通过。发布前需要验证真机触摸与滑动、输入法/自动填充、软键盘遮挡、弹层与锁滚、横竖屏和地址栏变化、安全区、文件上传与相机。自动化使用 Chromium/Firefox/WebKit，并单独记录模拟结果；iOS Safari、微信和 App WebView 需要原生验收。

源码仓库根目录使用 `pnpm check:compatibility` 运行自动回归，`pnpm compatibility:native:init` 创建真机验收模板，`pnpm check:compatibility:release` 检查原生证据。最低版本和完整验收规则由同级 design-ui 仓库的 `standards/browser-compatibility.md` 统一维护。证据未完成的环境保持待验收，不声明全部兼容。


### 介绍

组件库提供移动端和桌面端适配方案，
移动端使用 [postcss-px-to-viewport](https://github.com/evrone/postcss-px-to-viewport) 方案进行适配，
桌面端使用 `@maple-design/touch-emulator-vue` 方案进行适配。

### 移动端适配

#### CSS 单位适配

组件库设计基于 `375px` 宽度设计稿，推荐使用 postcss 插件将 `px` 单位转换成 `vmin` 单位从而实现移动端适配。
在 `webpack/vite` 项目根路径下创建 `postcss.config.js` 并做如下配置之后 `375px -> 100vmin`。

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

#### 主题包单位适配 (Viewport)

因为主题包是运行时挂载的，不受 postcss 影响，组件库提供了实用工具 `Themes.toViewport` 进行适配，函数返回的主题将默认使用 `375px -> 100vmin` 的规则。

```js
import { Themes } from '@maple-design/ui-vue'

const viewportTheme = Themes.toViewport(Themes.default.dark)
```

也可以对转换规则进行更改

```js
import { Themes } from '@maple-design/ui-vue'

const viewportTheme = Themes.toViewport(Themes.default.dark, {
  // 默认值为 375
  viewportWidth: 750,
  // 默认值为 'vmin'
  viewportUnit: 'vw',
  // 默认值为 6
  unitPrecision: 4,
})
```

####  主题包单位适配 (Rem)

与 `Viewport` 方案类似

```js
import { Themes } from '@maple-design/ui-vue'

const remTheme = Themes.toRem(Themes.default.dark)
```

也支持自定义

```js
import { Themes } from '@maple-design/ui-vue'

const viewportTheme = Themes.toRem(Themes.default.dark, {
  // 默认值为 16
  rootFontSize: 32,
  // 默认值为 6
  unitPrecision: 4,
})
```

### 桌面端适配

由于组件库交互事件使用 `touch` 事件进行开发，不支持桌面端的 `mouse` 事件，
推荐使用 `@maple-design/touch-emulator-vue` 将桌面端主鼠标拖拽转换为单指 `touch` 事件从而实现桌面端适配。

该包内置了环境感知与冲突防护：
- **自动跳过真机与浏览器移动端模拟**：在手机真机或开启浏览器 DevTools 移动端触摸模拟时自动跳过，运行中动态开/关 DevTools 移动端模拟也会自动暂停与恢复，无需刷新页面。
- **支持按需排除 `iframe` 与局部元素**：可通过 `skipIframe`（`true`、选择器如 `'#mobile'` 或自定义函数）跳过预览 `iframe`，也可在 `<iframe>`、`<html>` 或局部节点上声明 `data-no-touch-simulate` / `data-touch-emulator="off"`。
- **防重复注册与第三方共存**：多次引入或微前端多包共存仅会挂载单例；与 `@vant/touch-emulator` 等第三方模拟器同时存在时会自动礼让，不会派发双份 `touch` 事件。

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

## App / WebView 安全区

参见 [SafeArea 安全区与 App 适配](/zh-CN/components/safe-area/)：四边覆盖、显式 0、嵌套消费、Teleport 宿主、键盘边界与真机验收。
