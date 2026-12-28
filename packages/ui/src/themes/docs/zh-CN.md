# 主题定制

使用内置主题统一页面外观，再按需要覆盖少量 CSS 变量。主题控制配色、圆角和字体；设备边缘留白请使用 [SafeArea](/zh-CN/components/safe-area/)。

统一管理主题与 CSS 变量。包裹整个应用时是应用全局主题，包裹子树时是局部主题；两者使用相同的继承规则，不修改 html，也不会影响其他应用根节点。

## 如何选择

| 需求                     | 推荐方式                                            |
| ------------------------ | --------------------------------------------------- |
| 整个应用使用一种品牌风格 | `<mp-theme-provider :theme="Themes.firefly[mode]">` |
| 只修改一个区域或组件     | `<mp-theme-provider :style-vars="…">`               |
| 查找可覆盖的变量         | 本页变量说明及各组件文档的样式变量表                |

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

`theme` 支持 light/dark 或 Themes 预设对象；省略时继承外层。显式主题替换继承的预设，style-vars 定制仍向内继承。`style-vars` 覆盖主题默认变量，内层同名变量优先，null 清除本层覆盖。显式主题边界会重新计算已加载组件的变量别名。Provider 保留真实包裹元素，可通过 tag 修改；放入已有 Flex/Grid 布局时，可选择合适容器或设置 display: contents。

库内声明式菜单、对话框和浮动内容通过 Vue 上下文继承所属 Provider，挂到 body、自定义 popup-container 或行内都适用。脱离 Provider 创建的命令式服务需要将 popup-container 指向主题区域；第三方 Teleport 需要自行放置主题宿主。跨文档目标需加载该库样式。

## 在应用中使用

### 1. 选择内置主题

| 主题    | 亮色                   | 暗色                  | 风格                           |
| ------- | ---------------------- | --------------------- | ------------------------------ |
| 默认    | `Themes.default.light` | `Themes.default.dark` | 青绿色                         |
| Firefly | `Themes.firefly.light` | `Themes.firefly.dark` | 黄绿主按钮、深蓝文字、圆角字段 |

Firefly 亮色基于品牌样式，暗色为 Maple 适配版。品牌字体文件由业务自行加载；未加载时使用系统字体回退。


#### Firefly 的颜色角色与现有 API

| 用途               | Maple 写法                            | Horo 对应角色   |
| ------------------ | ------------------------------------- | --------------- |
| 黄色实心主行动     | `status="primary" variant="default"`  | primary         |
| 中性次级操作       | `status="secondary"`                  | secondary       |
| 紫色辅助实心       | `status="tertiary" variant="default"` | tertiary，仅 FY |
| 紫色文字操作       | `status="tertiary" variant="text"`    | text            |
| 中性文字操作       | `status="default" variant="text"`     | text_secondary  |
| 深色区域的黄色文字 | `status="primary" variant="text"`     | text_bg         |

黄色主色保持 `#EAFF68`。辅助紫色填充使用 `#CFC7FF`，亮色文字使用 `#9A89EB`；secondary 是中性色，不代表紫色。text/outline 保持透明，不给按钮额外加承托底。示例通过整张卡片的背景切换比较场景；原始亮色文字不应视为在所有浅色背景上都满足对比度要求。

选择、焦点、滑块、日期范围与强调链接使用辅助紫色；正文和普通页面强调保留深色文字的可读性适配。tonal 和暗色是 Maple 在现有 API 上的扩展，不声称是 Horo 原始暗色样本。

### 2. 设置页面背景和文字

组件主题与业务页面背景需要一起设置。将以下样式应用于 ThemeProvider 内包裹页面的元素：

```css
.app-page {
  color: var(--mp-sys-color-content-primary);
  background-color: var(--mp-sys-color-surface-page);
  color-scheme: var(--mp-color-scheme);
}
```

### 3. 在主题上覆盖变量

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
| 皮肤默认圆角 | `--mp-sys-radius-sm / md / lg / pill` 与 `--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius` | 承载平台与品牌默认圆角（例如移动端 `Search` 默认采用 `sys-radius-pill`，`Themes.firefly` 通过 `--mp-button-border-radius` 默认呈现胶囊按钮），切换皮肤无需改动业务模板。 |
| 局部几何形态 | 组件 `shape` 属性（`Button` 支持 `'default' \| 'rounded' \| 'pill' \| 'circle'`；`ButtonGroup`、`Tag`、`Search` 支持 `'default' \| 'rounded' \| 'pill'`） | `'default'` 跟随当前主题圆角变量；需要纯图标圆形按钮、局部胶囊标签，或在 `Themes.firefly` 胶囊主题下将紧凑工具栏按钮切回常规圆角矩形时，显式传入 `shape="circle"`、`shape="pill"` 或 `shape="rounded"`。 |
| 视觉填充层级 | 组件 `variant` 属性（`default`、`outline`、`tonal`、`text` 等） | 仅控制底色、描边与文字对比层级，不承担外轮廓圆角，可与任意 `shape` 和品牌皮肤自由组合。 |

## 尺寸单位转换

`Themes.toRem(theme, { rootFontSize, unitPrecision })` 和 `Themes.toViewport(theme, { viewportWidth, viewportUnit, unitPrecision })` 返回新对象，默认分别以 16px 和 375px 为基准，精度为 6，视口单位为 `vmin`。基准必须是有限正数，精度必须是 0–100 的整数，视口单位必须是 CSS 视口单位；无效选项抛出 `RangeError`。

`Themes.convert(theme, converter)` 对值中的 `px` 数字进行文本替换，回调收到带符号的数字字符串，返回替换文本。它不是 CSS 解析器，字符串和 URL 中匹配的文本也会替换；请仅传入适合转换的尺寸变量。

## 变量怎么找与覆盖边界

| 层级 | 示例 | 适合用途与覆盖约束 |
| --- | --- | --- |
| 品牌色阶 | `--mp-primary-1` … `--mp-primary-10` | 构建整套品牌色板，值为 RGB 通道 |
| 语义与共享原型 | `--mp-sys-color-content-primary`、`--mp-sys-color-accent`、`--mp-sys-popup-border-radius`、`--mp-sys-option-border-radius`、`--mp-sys-control-border-radius` | 跨组件统一文字／背景、交互强调色，以及**一行联动所有弹层、选项与内部共享编辑面板**的圆角、边框和阴影 |
| 公开组件变量 | `--mp-button-primary-color`、`--mp-button-border-radius`、`--mp-field-border-radius` | 定向调整单个组件或表单外壳，不影响其他组件 |
| 内部实现变量 | `--mp-internal-*` 及私有 `_components/*` 寄存器 | **严禁覆盖**：承载内部状态寄存器、父子联动计算与 JS 运行时测量传参，`StyleVars` 类型与主题契约门禁均会拦截 |

RGB 通道通过 `var(--mp-primary-6)` 使用；颜色成品值和尺寸按组件变量表填写。字体入口为 `--mp-sys-font-family`，字体文件由应用自行提供。

完整共享原型清单（`control-*`、`popup-*`、`option-*`、`surface-card-*`）见 [Design Token 与 CSS 变量](/zh-CN/guide/design-tokens/)，各组件公开变量见对应组件文档底部的 `CSS Variables` 章节；表单交互见 [Form](/zh-CN/components/form/)。

## 安装与默认值

```ts
import { ThemeProvider } from '@maple-design/ui-vue'
app.use(ThemeProvider)
ThemeProvider.setPropsDefaults({ theme: 'light', tag: 'section', styleVars: () => ({}) })
```

默认值用于之后创建的实例，显式 Props 优先。对象变量为每个实例复制；SSR 输出与客户端相同的主题边界，不持有跨请求的主题状态。

## API

### ThemeProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 亮暗模式或主题预设，省略时继承 | `ThemeProviderTheme` | — |
| style-vars | 本层 CSS 变量，null 清空覆盖 | `StyleVars \| null` | `{}` |
| tag | 包裹元素标签 | `string` | `'div'` |

默认插槽为组件内容，无事件。

## Types

```ts
import { Themes } from '@maple-design/ui-vue'
```

导出 ThemeProvider、themeProviderProps、ThemeProviderProps、ThemeProviderInstance、ThemeProviderDefaults、ThemeProviderTheme、ThemeProviderMode、StyleVarName、StyleVars。变量支持完整 --mp- 名称及库前缀驼峰名称；值为 CSS 字符串，尺寸需要单位。

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
