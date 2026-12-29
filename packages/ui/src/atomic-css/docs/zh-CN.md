# 原子化配置

Maple 提供官方的 **UnoCSS** 与 **Tailwind CSS** 预设（Preset），将通用布局、数值间距（`1 = 1px`）、圆角、字号和响应式断点统一挂载到 `mp-` 前缀与 `--mp-*` 主题 CSS 变量上。

- **二选一接入**：UnoCSS 与 Tailwind CSS 生成相同的类名（如 `mp-flex`、`mp-p-16`、`mp-gap-8`、`mp-bg-primary`），项目中任选其一即可。
- **自动跟随主题**：暗色模式与 `ThemeProvider` 切换只改 `--mp-*` CSS 变量，模板类名无需变动。
- **如果不接入 UnoCSS / Tailwind**：组件库自身也内置了语义文字、容器表面、描边与海拔等固定语义工具类（如 `mp-content-primary`、`mp-surface-muted`），详见 [工具类总览](/zh-CN/guide/style/utilities/)。

日常类名分类速查见 [常用写法](/zh-CN/guide/style/atomic-usage/)。

---

### UnoCSS（Vite 项目推荐）

#### 1. 安装依赖

```shell
# playground-ignore
pnpm add -D unocss @maple-design/preset-unocss-vue
```

#### 2. 构建配置

新建 `uno.config.ts` 并在 `vite.config.ts` 中注册插件：

```ts
// playground-ignore
// uno.config.ts
import { presetMaple } from '@maple-design/preset-unocss-vue'
import { defineConfig } from 'unocss'

export default defineConfig({
  presets: [presetMaple()],
})
```

```ts
// playground-ignore
// vite.config.ts
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), UnoCSS()],
})
```

可选参数：`presetMaple({ colors, fontSize, breakpoints })`，设为 `false` 可关闭对应映射。

#### 3. 入口引入样式

在 `main.ts` 中引入 UnoCSS 虚拟样式表，并确保已加载 Maple 主题变量：

```ts
// playground-ignore
// main.ts
// 1. 加载 --mp-* 主题变量（按项目的组件引入方式二选一）：
import '@maple-design/ui-vue/style' // 完整引入项目已包含全部变量与内置工具类
// import '@maple-design/ui-vue/utilities/style' // 按需引入项目推荐：仅加载 --mp-* 主题变量与内置语义工具类

// 2. 加载 UnoCSS 生成的原子类样式（mp-flex / mp-p-16 等由此生效）
import 'virtual:uno.css'
```

---

### Tailwind CSS

#### 1. 安装依赖

```shell
# playground-ignore
pnpm add -D tailwindcss @maple-design/preset-tailwindcss-vue
```

#### 2. 配置与样式入口（Tailwind v3）

```js
// playground-ignore
// tailwind.config.js
import { presetMaple } from '@maple-design/preset-tailwindcss-vue'

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  presets: [presetMaple()],
}
```

在全局样式文件（如 `src/style.css`）中添加 Tailwind 指令，并在 `main.ts` 中与 Maple 主题样式一同引入：

```css
/* playground-ignore */
/* src/style.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```ts
// playground-ignore
// main.ts
import '@maple-design/ui-vue/style' // 按需引入项目可改用 '@maple-design/ui-vue/utilities/style'
import './style.css'
```

#### 2. 配置与样式入口（Tailwind v4）

```js
// playground-ignore
// tailwind.config.js
import { presetMaple } from '@maple-design/preset-tailwindcss-vue'

export default {
  presets: [presetMaple({ tailwindVersion: 4 })],
}
```

```css
/* playground-ignore */
/* src/style.css */
@import 'tailwindcss';
@config '../tailwind.config.js';
```

在 `main.ts` 中同样引入 Maple 主题样式与 `./style.css`。Tailwind v4 下前缀为变体写法，如 `mp:p-4`、`mp:bg-primary`、`mp:sm:p-4`（v4 不支持 v3 的 `corePlugins` 屏蔽规则，默认阴影工具类仍可生成）。

---

### 快速上手示例

配好上述任一引擎后，即可直接在组件模板中组合 `mp-*` 类名：

```vue
<template>
  <div class="mp-flex mp-max-w-md mp-flex-col mp-gap-12 mp-rounded-lg mp-border mp-border-solid mp-border-gray-200 mp-bg-body mp-p-16">
    <h3 class="mp-m-0 mp-text-lg mp-text-primary">第一张原子化卡片</h3>
    <p class="mp-m-0 mp-text-sm">组合小类完成布局，不需要另外写组件样式。</p>

    <div class="mp-flex mp-items-center mp-justify-between mp-gap-8 mp-rounded-md mp-bg-gray-100 mp-p-12">
      <code>mp-flex mp-items-center mp-gap-8</code>
      <span class="mp-text-success">Success</span>
    </div>

    <mp-button class="mp-rounded-md mp-border-0 mp-bg-primary mp-px-16 mp-py-8 mp-text-white hover:mp-opacity-80">
      保存
    </mp-button>
  </div>
</template>
```

读法：`mp-` 是 Maple 前缀；`flex` 是布局；`p/px/py/gap` 是间距；`bg/text/border` 是颜色；`rounded` 是圆角；`hover:` 是交互状态。预览区使用等价 CSS 变量展示效果，真实项目中由 UnoCSS / Tailwind 按需生成。

### 与内置语义工具类的分工

| 来源 | 入口 / 包 | 负责范围 | 示例 |
| --- | --- | --- | --- |
| **UnoCSS / Tailwind Preset** | `@maple-design/preset-unocss-vue` 或 `@maple-design/preset-tailwindcss-vue` | 布局、间距、宽高、圆角、响应式断点，以及主题功能色与字号 | `mp-flex`、`mp-p-16`、`mp-bg-primary`、`mp-text-md`、`sm:mp-flex` |
| **内置语义 Utilities** | `@maple-design/ui-vue/utilities/style`（全量 `style` 已含） | 设计系统语义前景、表面层级、中性填充、语义描边与海拔 | `mp-content-primary`、`mp-surface-muted`、`mp-fill-subtle`、`mp-border-default` |

---

### 用法一览（与主题绑定的类）

完整分类（Flex / 间距 / 尺寸 / 溢出 / 圆角等）见 [常用写法](/zh-CN/guide/style/atomic-usage/)。下面列出 Preset 映射到 Maple Token 的部分。

#### 颜色

| Theme key | CSS 变量 | 常用类 |
| --- | --- | --- |
| `body` | `--mp-sys-color-surface-page` | `mp-bg-body` |
| `primary` | `--mp-sys-color-action-primary` | `mp-bg-primary` `mp-text-primary` `mp-border-primary` |
| `info` | `--mp-sys-color-status-info` | `mp-bg-info` `mp-text-info` `mp-border-info` |
| `success` | `--mp-sys-color-status-success` | `mp-bg-success` `mp-text-success` `mp-border-success` |
| `warning` | `--mp-sys-color-status-warning` | `mp-bg-warning` `mp-text-warning` `mp-border-warning` |
| `danger` | `--mp-sys-color-status-danger` | `mp-bg-danger` `mp-text-danger` `mp-border-danger` |
| `disabled` | `--mp-sys-color-surface-disabled` | `mp-bg-disabled` `mp-text-disabled` |

#### 字号

| 档位 | CSS 变量 | Uno / Tailwind 类名 |
| --- | --- | --- |
| xs | `--mp-font-size-xs` | `mp-text-xs` |
| sm | `--mp-font-size-sm` | `mp-text-sm` |
| md | `--mp-font-size-md` | `mp-text-md` |
| lg | `--mp-font-size-lg` | `mp-text-lg` |

不要与内置语义工具类的文字前景类（`mp-content-primary` … `mp-content-decorative`）混淆。

#### 间距

间距与宽高数值直接对应像素，`1 = 1px`。例如 `mp-h-10` 为 10px；百分比用 `mp-w-full` / `mp-h-full` 或 `mp-w-1/2`。

| 类型 | 示例 |
| --- | --- |
| margin | `mp-m-16` `mp-mt-16` `mp-mx-8` `mp-my-24` |
| padding | `mp-p-16` `mp-pt-16` `mp-px-8` `mp-py-24` |
| gap | `mp-gap-8` `mp-gap-x-16` `mp-gap-y-24` |
| auto | `mp-m-auto` `mp-ml-auto` |
| width / height | `mp-w-10` `mp-h-10` `mp-w-full` `mp-h-auto` `mp-w-1/2` |

#### 断点

`sm` 768px / `md` 992px / `lg` 1200px / `xl` 1920px（断点前缀本身不加 `mp-`，如 `sm:mp-bg-info`）。

#### 组合示例

```html
<!-- playground-ignore -->
<template>
  <div class="mp-bg-body mp-content-primary mp-text-md">
    <span class="mp-text-primary">primary</span>
    <div class="mp-bg-primary mp-text-lg sm:mp-bg-info md:mp-bg-warning">maple</div>
  </div>
</template>
```

---

### 注意事项与跨端说明

- **类名静态扫描**：不要写 `mp-bg-${status}` 动态拼接；UnoCSS / Tailwind 只扫描源码中完整出现的类名字符串。
- **单一生成器**：同一应用内 UnoCSS 与 Tailwind CSS 二选一，不要同时启用。
- **与 Cedar（桌面端）的关系**：Cedar 对应预设包为 `@cedar-design/preset-unocss-vue` 与 `@cedar-design/preset-tailwindcss-vue`（前缀 `c-`）。由于 Tailwind 的 `prefix` 为全局配置且两端共用同名 theme key，请按具体应用只加载当前端对应的一个 Preset，不要在同一个 UnoCSS / Tailwind 实例中混装两套 Preset。

## 基础示例

### 基础用法

```demo
../example/basic.vue
```
