# 主题定制

使用内置主题或 `Themes.fromSeed` 统一页面外观，再按需要覆盖少量公开 CSS 变量。主题控制配色、圆角、阴影和字体；设备边缘留白请使用 [SafeArea](/zh-CN/components/safe-area/)。

使用 `ThemeProvider` 统一管理主题与 CSS 变量。包裹整个应用时作为应用全局主题，包裹子树时作为局部主题；两者使用相同的继承规则，不修改 `html`，也不会影响其他应用根节点。

## 如何选择

| 定制场景 | 推荐方式 | 适用边界 |
| --- | --- | --- |
| 默认主题切换亮／暗模式 | `<mp-theme-provider :theme="mode">`（`'light' \| 'dark'`）或 `Themes.default[mode]` | 直接复用内置默认青绿色体系，无需调用 `fromSeed` |
| 整个应用使用内置品牌皮肤 | `<mp-theme-provider :theme="Themes.firefly[mode]">` | 一键启用萤火虫双品牌色（黄绿主按钮 + 辅助紫交互强调 + 胶囊圆角）及亮暗适配 |
| 自定义企业品牌主色／圆角／密度 | 预先用 `Themes.fromSeed({ primary, accent, mode, ... })` 生成亮／暗主题并传给 `:theme` | **全局换品牌色首选**：1 个种子色自动推导 OKLCH 10 阶色板、选中表面与实心按钮自动反差文字色 |
| 统一修改一类共享结构（所有弹层、选项） | 在 `ThemeProvider` 的 `:style-vars` 覆盖 `--mp-sys-popup-border-radius` 等 System 共享原型变量 | 一行联动所有弹层、下拉选项与内部共享子面板 |
| 只修改一个区域或单个组件 | `<mp-theme-provider :style-vars="…">` 覆盖 `--mp-button-border-radius` 等公开组件变量 | 影响边界最清晰，详情见本页分层说明及各组件文档底部的 `CSS Variables` 表 |

## 基础示例

### 内置主题预览

在页面主题菜单中切换品牌和亮暗模式，比较同一份预约表单。输入、选择、开关和校验提示均可操作，提交仅在本地演示。

```demo
../example/BrandForm.vue
```

## 局部主题与定制

### 局部定制

选择一种颜色，“定制按钮”随之变化，“默认按钮”继续使用页面主题。这个例子只覆盖按钮的颜色和圆角，不修改站点全局主题。

```demo
../example/LocalTheme.vue
```

### 动态种子主题（fromSeed）

当内置预设不满足业务品牌色时，使用 `Themes.fromSeed` 从 1 个主色（或 `primary + accent` 双品牌色）实时推导完整亮／暗主题、圆角档位与自动对比度前景色。

```demo
../example/SeedTheme.vue
```

## 品牌与状态对照

### 萤火虫按钮使用场景

沿用现有 status × variant API：黄色 primary、中性 secondary、紫色 tertiary。切换卡片背景对照透明按钮，再操作单选、多选、开关、滑块、输入框和链接，查看紫色交互反馈。

```demo
../example/FireflyScenes.vue
```

### 更多组件状态

需要检查主题在不同尺寸、字段变体、禁用、只读、错误和上传状态下的表现时，再展开对应分组。控制项和恢复入口始终可用。

```demo
../example/ThemeDetails.vue
```

## ThemeProvider 示例

### 变量覆盖

```demo
../../theme-provider/example/demos/basic.vue
```

### 根部与嵌套

```demo
../../theme-provider/example/demos/local-theme.vue
```

```vue
<template>
  <mp-theme-provider :theme="mode">
    <App />
    <mp-theme-provider theme="light">
      <Preview />
    </mp-theme-provider>
  </mp-theme-provider>
</template>
```

`theme` 支持 `'light'`、`'dark'` 或 `Themes` 预设／`fromSeed` 返回的主题对象；省略时继承外层。显式主题替换继承的预设并重新计算已加载组件的变量别名，`style-vars` 定制仍继续向内继承（内层同名变量优先，`null` 清除本层覆盖）。Provider 保留真实包裹元素，可通过 `tag` 修改；放入已有 Flex / Grid 布局时，可选择合适容器或设置 `display: contents`。

库内声明式菜单、对话框和浮动内容通过 Vue 上下文继承所属 Provider，挂到 `body`、自定义 `popup-container` 或行内都适用。脱离 Provider 创建的命令式服务需要将 `popup-container` 指向主题区域；第三方 `Teleport` 需要自行放置主题宿主。跨文档目标需加载该库样式。

## 在应用中使用

### 1. 选择内置主题与亮暗切换

| 主题 | 亮色 | 暗色 | 风格 |
| --- | --- | --- | --- |
| 默认 | `Themes.default.light`（或 `theme="light"`） | `Themes.default.dark`（或 `theme="dark"`） | 青绿色主行动、清晰中性灰层级 |
| Firefly | `Themes.firefly.light` | `Themes.firefly.dark` | 黄绿主按钮、辅助紫交互强调、深蓝文字、圆角字段 |

如果只是使用默认青绿色主题切换亮暗，直接传 `<mp-theme-provider :theme="isDark ? 'dark' : 'light'">` 或 `:theme="Themes.default[mode]"` 即可，无需调用 `Themes.fromSeed({ mode })`。Firefly 亮色基于品牌样式，暗色为 Maple 适配版；品牌字体文件由业务自行加载，未加载时使用系统字体回退。

#### Firefly 的颜色角色与组件 API

| 视觉用途 | Maple 写法 | 品牌语义角色 |
| --- | --- | --- |
| 黄色实心主行动 | `status="primary" variant="default"` | `primary` |
| 中性次级操作 | `status="secondary"` | `secondary` |
| 紫色辅助实心操作 | `status="tertiary" variant="default"` | `tertiary`（Firefly 双色扩展） |
| 紫色文字操作 | `status="tertiary" variant="text"` | `text` |
| 中性文字操作 | `status="default" variant="text"` | `text_secondary` |
| 深色区域的黄色文字 | `status="primary" variant="text"` | `text_bg` |

黄色主色保持 `#EAFF68`。辅助紫色填充使用 `#CFC7FF`，亮色文字使用 `#9A89EB`；`secondary` 是中性色，不代表紫色。`text` / `outline` 保持透明，不给按钮额外加承托底。选择、焦点、滑块、日期范围与强调链接统一跟随 `--mp-sys-color-accent` 使用辅助紫色；正文和普通页面强调保留深色文字的可读性适配。

### 2. 用 Themes.fromSeed 生成自定义品牌主题

这里需要区分**主题定制**与**主题切换**两件事：`Themes.fromSeed(...)` 负责**主题定制**（在模块初始化时按种子派生静态 CSS 变量表 `StyleVars`），而 `<mp-theme-provider :theme="customBrand[mode]">` 负责**运行时主题切换**（仅做 O(1) 对象引用切换，无运行时 CSS-in-JS 计算开销）。推荐在模块顶层预先生成 `light` 与 `dark` 两份主题对象，切换亮暗模式时与内置预设写法完全一致：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Themes } from '@maple-design/ui-vue'

const customBrand = {
  light: Themes.fromSeed({ primary: '#6366f1', mode: 'light', radius: 'lg' }),
  dark: Themes.fromSeed({ primary: '#6366f1', mode: 'dark', radius: 'lg' }),
}

const mode = ref<'light' | 'dark'>('light')
</script>

<template>
  <mp-theme-provider :theme="customBrand[mode]">
    <div class="app-page">
      <App />
    </div>
  </mp-theme-provider>
</template>
```

### 3. 设置页面背景和文字

组件主题与业务页面背景需要一起设置。将以下样式应用于 `ThemeProvider` 内包裹页面的元素：

```css
.app-page {
  color: var(--mp-sys-color-content-primary);
  background-color: var(--mp-sys-color-surface-page);
  color-scheme: var(--mp-color-scheme);
}
```

### 4. 在主题上覆盖变量

基于现有主题扩展，切换亮暗模式时分别使用对应基础对象。下面只调整按钮圆角：

```vue
<script setup>
import { ref } from 'vue'
import { Themes } from '@maple-design/ui-vue'
const mode = ref('dark')
</script>
<template>
  <mp-theme-provider :theme="Themes.firefly[mode]" :style-vars="{ '--mp-button-border-radius': '12px' }">
    <App />
  </mp-theme-provider>
</template>
```

## 圆角与几何形状分层

Maple 将控件圆角拆分为三层正交职责，兼顾品牌皮肤的一键切换与单实例的双向几何控制：

| 层级 | 控制方式 | 设计意图与适用场景 |
| --- | --- | --- |
| 皮肤默认圆角 | `--mp-sys-radius-sm / md / lg / pill`（或 `Themes.fromSeed({ radius })`）与 `--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius` | 承载平台与品牌默认圆角（例如移动端 `Search` 默认采用 `sys-radius-pill`，`Themes.firefly` 通过 `--mp-button-border-radius` 默认呈现胶囊按钮），切换皮肤无需改动业务模板。 |
| 局部几何形态 | 组件 `shape` 属性（`Button` 支持 `'default' \| 'rounded' \| 'pill' \| 'circle'`；`ButtonGroup`、`Tag`、`Search` 支持 `'default' \| 'rounded' \| 'pill'`） | `'default'` 跟随当前主题圆角变量；需要纯图标圆形按钮、局部胶囊标签，或在 `Themes.firefly` 胶囊主题下将紧凑工具栏按钮切回常规圆角矩形时，显式传入 `shape="circle"`、`shape="pill"` 或 `shape="rounded"`。 |
| 视觉填充层级 | 组件 `variant` 属性（`default`、`outline`、`tonal`、`text` 等） | 仅控制底色、描边与文字对比层级，不承担外轮廓圆角，可与任意 `shape` 和品牌皮肤自由组合。 |

## 尺寸单位转换（移动端视口缩放专属）

当移动端 H5 工程启用 `postcss-px-to-viewport` 或 `postcss-pxtorem` 做整屏等比缩放时，构建期插件无法转换运行时 JS 主题对象中的 `px` 字面量。此时可使用移动端专属转换工具：

`Themes.toRem(theme, { rootFontSize, unitPrecision })` 和 `Themes.toViewport(theme, { viewportWidth, viewportUnit, unitPrecision })` 返回新对象，默认分别以 `16px` 和 `375px` 为基准，精度为 `6`，视口单位为 `vmin`。基准必须是有限正数，精度必须是 `0–100` 的整数，视口单位必须是合法 CSS 视口单位；无效选项抛出 `RangeError`。

`Themes.convert(theme, converter)` 对值中的 `px` 数字进行文本替换，回调收到带符号的数字字符串并返回替换文本。它不是 CSS 解析器，字符串和 URL 中匹配的文本也会替换；请仅传入适合转换的尺寸变量。桌面端采用响应式栅格与固定控件字号，无需此类整屏视口转换。

## 变量怎么找与覆盖边界

| 层级 | 示例 | 适合用途与覆盖约束 |
| --- | --- | --- |
| Foundation 品牌色阶 | `--mp-primary-1` … `--mp-primary-10`、`--mp-brand-1` … `--mp-brand-10` | 标准 CSS 颜色值（`#hex` / `rgb()` / `oklch()`）构成的基础色板与灰阶，优先由 `Themes` 或 `fromSeed` 统一派生 |
| System 语义与共享原型 | `--mp-sys-color-content-primary`、`--mp-sys-color-accent`、`--mp-sys-popup-border-radius`、`--mp-sys-option-border-radius`、`--mp-sys-control-border-radius` | 跨组件统一文字／背景、交互强调色，以及**一行联动所有弹层、选项与内部共享编辑面板**的圆角、边框和阴影 |
| Component 公开组件变量 | `--mp-button-primary-color`、`--mp-button-border-radius`、`--mp-field-border-radius` | 定向调整单个组件或表单外壳，不影响其他组件 |
| Internal 内部实现变量 | `--mp-internal-*` 及私有 `_components/*` 寄存器 | **严禁覆盖**：承载内部状态寄存器、父子联动计算与 JS 运行时测量传参，`StyleVars` 类型与主题契约门禁均会拦截 |

所有颜色变量均采用标准 CSS `<color>` 值（禁止裸 RGB 通道元组），尺寸变量需携带明确 CSS 单位。全局字体入口为 `--mp-sys-font-family`，字体资源由业务应用自行提供。

完整共享原型清单（`control-*`、`popup-*`、`option-*`、`surface-card-*`）见 [Design Token 与 CSS 变量](/zh-CN/guide/design-tokens/)，各组件公开变量见对应组件文档底部的 `CSS Variables` 章节；表单交互见 [Form](/zh-CN/components/form/)。

## 安装与默认值

```ts
import { ThemeProvider } from '@maple-design/ui-vue'
app.use(ThemeProvider)
ThemeProvider.setPropsDefaults({ theme: 'light', tag: 'section', styleVars: () => ({}) })
```

默认值用于之后创建的实例，显式 Props 优先。对象变量为每个实例复制；SSR 输出与客户端相同的主题边界，不持有跨请求的主题状态。

## API

### Themes.fromSeed(seed, options?)

基于 OKLCH 感知均匀色彩空间，从简洁的种子对象自动推导 10 阶亮／暗色板、表面对比度阶梯、圆角档位、浮层阴影、毛玻璃滤镜与移动端触控密度，返回可直接传给 `<mp-theme-provider :theme="...">` 的 `StyleVars` 变量表：

| 参数字段 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `primary` | 品牌主色种子，驱动主行动按钮、`--mp-primary-1…10` / `--mp-brand-1…10` 色阶及实心按钮反差文字色（支持 `#hex`、`rgb()` / `rgba()`、`hsl()` / `hsla()`、`oklch()` 标准 CSS 颜色；带透明度输入自动归一化为不透明色阶） | `string` | `'#00bebe'` |
| `accent` | 跨控件交互强调色种子，驱动勾选／单选／开关、滑块、焦点环、下拉选中底色与日期激活态（省略时跟随 `primary`） | `string` | 跟随 `primary` |
| `mode` | 亮暗色彩模式（省略时若传入相对亮度 `< 0.22` 的深色 `surface`，自动推断为 `'dark'`） | `'light' \| 'dark'` | `'light'` |
| `surface` | 页面背景基调色（`--mp-sys-color-surface-page`），自动联动生成带同色温倾向的 10 阶灰板及暗色多层抬升容器表面 | `string` | 亮 `'#ffffff'` / 暗 `'#17171a'` |
| `content` | 主文字基调色（`--mp-sys-color-content-primary`），自动派生正文／次要／辅助／禁用文字透明度及中性填充、描边阶梯；若亮暗模式共用同一深色或浅色 `content` 且与当前 `surface` 对比不足，自动适配为同色相高对比可读文字色 | `string` | 亮 `'#1d2129'` / 暗 `'#f2f3f5'` |
| `info` | 信息语义状态色种子（自动派生 `--mp-info-1…10`、`--mp-blue-1…10` 及可读前景／反差色） | `string` | `'#3491fa'` |
| `success` | 成功语义状态色种子（自动派生 `--mp-success-1…10` 及可读前景／反差色） | `string` | `'#00b42a'` |
| `warning` | 警告语义状态色种子（自动派生 `--mp-warning-1…10` 及可读前景／反差色） | `string` | `'#ff7d00'` |
| `danger` | 危险／错误语义状态色种子（自动派生 `--mp-danger-1…10` 及可读前景／反差色） | `string` | `'#f53f3f'` |
| `radius` | 全局圆角预设档位或四档分项配置（省略时保持系统默认 `sm: 2px, md: 4px, lg: 8px, pill: 999px`） | `ThemeRadiusPreset \| { sm?: string; md?: string; lg?: string; pill?: string }` | — |
| `borderWidth` | 全局控件与浮层统一描边宽度（映射 `--mp-sys-border-width`，需带 CSS 单位，如 `'1.5px'`） | `string` | —（系统默认 `'1px'`） |
| `shadow` | 浮层与卡片阴影风格预设或三档分项配置（映射 `--mp-sys-shadow-sm / md / lg`） | `ThemeShadowPreset \| { sm?: string; md?: string; lg?: string }` | — |
| `backdropBlur` | 弹层毛玻璃模糊预设或自定义滤镜长度（如 `'12px'` / `'blur(12px)'`；启用非零模糊时自动将 `raised` / `overlay` 浮层转为半透明磨砂表面） | `ThemeBlurPreset \| string` | — |
| `density` | 五档交互控件高度密度预设或分档高度覆盖（映射 `--mp-sys-control-height-xs…xl`） | `ThemeDensityPreset \| Partial<Record<'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl', string>>` | — |
| `fontFamily` | 主题作用域字体族（映射 `--mp-sys-font-family`） | `string` | — |
| `recipe` | 柔和填充混色比例与交互状态透明度微调配方 | `ThemeSeedRecipe` | 见下方配方表 |
| `options.prefix` | 第二个可选参数 `options` 中的变量前缀（同时决定默认采用移动 `'mp'` 或桌面 `'c'` 控件密度表） | `'mp' \| 'c' \| string` | `'mp'` |

#### radius 圆角预设档位对照

`--mp-sys-radius-sm` 默认服务列表选项、小标签、复选框与日期格；`--mp-sys-radius-md` 默认联动按钮、输入框／选择器（`--mp-sys-control-border-radius`）、底部弹层／Popover（`--mp-sys-popup-border-radius`）与卡片容器；`--mp-sys-radius-lg` 服务对话框／抽屉等大容器；`--mp-sys-radius-pill` 服务搜索框、开关、徽标与显式胶囊形态：

| 档位值 | `--mp-sys-radius-sm` | `--mp-sys-radius-md` | `--mp-sys-radius-lg` | `--mp-sys-radius-pill` | 视觉风格与特殊联动 |
| --- | --- | --- | --- | --- | --- |
| 不传（系统默认） | `2px` | `4px` | `8px` | `999px` | 组件库默认标准圆角基准 |
| `'none'` | `0px` | `0px` | `0px` | `0px` | 全直角硬朗风格（含胶囊位一并清零） |
| `'sharp'` | `0px` | `2px` | `4px` | `999px` | 极简微倒角商务风格 |
| `'sm'` | `2px` | `4px` | `6px` | `999px` | 紧凑克制圆角 |
| `'md'` | `4px` | `8px` | `12px` | `999px` | 均衡现代圆角 |
| `'lg'` | `8px` | `14px` | `20px` | `999px` | **大圆角现代卡片／控件风格**（按钮、输入框、弹层与卡片统一升级为 `14px`） |
| `'xl'` | `12px` | `20px` | `28px` | `999px` | 超大柔和圆角 |
| `'pill'` | `12px` | `24px` | `32px` | `999px` | **胶囊控件风格**：额外将 `--mp-sys-control-border-radius` 设为 `var(--mp-sys-radius-pill)`，所有尺寸（含 `56px` / `60px` 大尺寸）按钮与单行输入框均呈完整胶囊形，弹层与卡片保持 `24px` 圆角面板 |

#### shadow、backdropBlur 与 density 预设档位对照

| 参数 | 可选预设值 | 映射结果与行为说明 |
| --- | --- | --- |
| `shadow` | `'none'` / `'flat'` | `--mp-sys-shadow-sm / md / lg` 均设为 `'none'`（纯扁平无阴影，适合用描边区分层级） |
| `shadow` | `'crisp'` | 短距清晰层次阴影（亮色基准透明度 `0.10`，暗色 `0.36`） |
| `shadow` | `'soft'` | 柔和扩散悬浮阴影（亮色基准透明度 `0.08`，暗色 `0.42`） |
| `shadow` | `'brutal'` | 新粗野主义无模糊硬边偏移阴影（`2px` / `4px` / `6px` 实心色块偏移，亮色跟随主文字色，暗色使用 `rgba(0, 0, 0, 0.85)`） |
| `backdropBlur` | `'none'` | `--mp-sys-backdrop-filter-popup: none`，浮层保持不透明纯色表面 |
| `backdropBlur` | `'sm'` / `'md'` / `'lg'` | 分别映射 `'blur(8px)'` / `'blur(14px)'` / `'blur(24px)'`，并自动将 `raised` / `overlay` 浮层表面切换为亮色 `0.86 / 0.82`、暗色 `0.80 / 0.76` 半透明磨砂底色 |
| `density` | `'compact'` | `--mp-sys-control-height-xs…xl` 移动端依次为 `38px / 42px / 46px / 50px / 54px`（`prefix: 'c'` 桌面端为 `24px / 28px / 32px / 36px / 40px`） |
| `density` | `'default'` | `--mp-sys-control-height-xs…xl` 移动端依次为 `44px / 48px / 52px / 56px / 60px`（`prefix: 'c'` 桌面端为 `28px / 32px / 36px / 40px / 44px`） |
| `density` | `'comfortable'` | `--mp-sys-control-height-xs…xl` 移动端依次为 `48px / 52px / 56px / 60px / 66px`（`prefix: 'c'` 桌面端为 `32px / 36px / 40px / 44px / 50px`） |

#### recipe 混色与交互透明度子字段（ThemeSeedRecipe）

| 子字段 | 映射变量 | 说明 | 默认值 |
| --- | --- | --- | --- |
| `tonalMix` | `--mp-sys-recipe-tonal-mix` | `tonal` 柔和填充变体的状态主色混入比例 | 亮 `'12%'` / 暗 `'18%'` |
| `standardBgMix` | `--mp-sys-recipe-standard-background-mix` | `standard` 浅底描边变体的背景主色混入比例 | 亮 `'8%'` / 暗 `'14%'` |
| `standardBorderMix` | `--mp-sys-recipe-standard-border-mix` | `standard` 浅底描边变体的边框主色混入比例 | 亮 `'30%'` / 暗 `'38%'` |
| `hoverOpacity` | `--mp-sys-state-opacity-hover` | 实心控件悬停态不透明度 | —（保持系统默认） |
| `activeOpacity` | `--mp-sys-state-opacity-active` | 实心控件按压态不透明度 | —（保持系统默认） |
| `plainHoverOpacity` | `--mp-sys-state-plain-opacity-hover` | 纯文本／透明底控件悬停态不透明度 | —（保持系统默认） |
| `plainActiveOpacity` | `--mp-sys-state-plain-opacity-active` | 纯文本／透明底控件按压态不透明度 | —（保持系统默认） |

### ThemeProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `theme` | 亮暗模式或主题预设，省略时继承 | `ThemeProviderTheme` | — |
| `style-vars` | 本层 CSS 变量，`null` 清空覆盖 | `StyleVars \| null` | `{}` |
| `tag` | 包裹元素标签 | `string` | `'div'` |

默认插槽为组件内容，无事件。

## Types

```ts
import {
  Themes,
  fromSeed,
  ThemeProvider,
  themeProviderProps,
  type ThemeSeed,
  type ThemeSeedRecipe,
  type FromSeedOptions,
  type ThemeRadiusPreset,
  type ThemeShadowPreset,
  type ThemeDensityPreset,
  type ThemeBlurPreset,
  type ThemeProviderProps,
  type ThemeProviderInstance,
  type ThemeProviderDefaults,
  type ThemeProviderTheme,
  type StyleVarName,
  type StyleVars,
} from '@maple-design/ui-vue'
```

导出 `Themes`、`fromSeed`、`ThemeProvider`、`themeProviderProps`、`ThemeSeed`、`ThemeSeedRecipe`、`FromSeedOptions`、`ThemeRadiusPreset`、`ThemeShadowPreset`、`ThemeDensityPreset`、`ThemeBlurPreset`、`ThemeProviderProps`、`ThemeProviderInstance`、`ThemeProviderDefaults`、`ThemeProviderTheme`、`StyleVarName`、`StyleVars`。变量支持完整 `--mp-*` 名称及库前缀驼峰名称；值为 CSS 字符串，尺寸需要单位。

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
