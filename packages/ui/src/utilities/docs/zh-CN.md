# 总览 Utilities

Maple / Cedar 语义与结构一致，**类名必须带库前缀**（`mp-` / `c-`），变量分别为 `--mp-*` / `--c-*`，避免混用撞名。
不做无前缀别名，不做向后兼容。

| | Maple | Cedar |
|---|---|---|
| 类名 | `mp-content-primary`、`mp-mt-16` | `c-text-1`、`c-mt-16` |
| 形态 | 独立 Utilities + Uno/TW preset | 固定 Utilities + Uno/TW preset |
| Token | `--mp-*` | `--c-*` |

### 引入

```js
// playground-ignore
import '@maple-design/ui-vue/utilities/style'
```

需已加载主题变量（`style/theme/css-variables`）。

### 分册

| 页面 | 内容 |
|---|---|
| [颜色 Color](/zh-CN/guide/style/color/) | 功能色、文字 / 填充 / 边框 / 背景层级 |
| [常用写法](/zh-CN/guide/style/atomic-usage/) | Flex / 间距 / 尺寸 / 溢出 / 圆角等日常原子类 |
| [海拔 Elevation](/zh-CN/guide/style/) | `mp-elevation--0` … `--24` |
| [字体排版 Typography](/zh-CN/guide/style/typography/) | Cedar 有完整包；Maple 用 token / 原子化 |
| [原子化 CSS](/zh-CN/guide/style/atomic-css/) | Uno / TW 安装与配置 |
| [Utility 规范](/zh-CN/practices/utility-spec/) | 两端共用约定 |

色阶变量见 [色板 Palette](/zh-CN/guide/style/palette/)，不进默认工具包。左侧预览为总览快照。

## 圆角与组件几何职责边界

- **自定义布局节点**：使用圆角原子类或 System 圆角变量（`--mp-sys-radius-sm / md / lg / pill`）。
- **组件默认圆角与品牌皮肤**：由主题预设（如 `Themes.default`、`Themes.firefly`）与组件公开圆角变量（`--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius`）统一驱动，详见 [主题定制](/zh-CN/themes/) 与 [Design Token 分层](/zh-CN/guide/design-tokens/)。
- **单实例几何覆写**：使用组件 `shape` 属性（`'default' | 'rounded' | 'pill' | 'circle'`）表达双向局部几何形态，不要通过工具类强行覆盖组件外轮廓；`variant` 仅负责视觉填充与描边层级。

## 基础示例

### 基础用法

```demo
../example/basic.vue
```
