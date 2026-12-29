# 工具类总览

Maple 与 Cedar 遵循统一的工具类设计规范：**所有类名均带库前缀**（Maple 为 `mp-`，Cedar 为 `c-`），分别消费 `--mp-*` 与 `--c-*` CSS 变量，避免与其他样式库冲突，不提供无前缀别名。

按项目是否接入原子化引擎，分两层使用：

| 层级 | 包 / 样式入口 | 包含内容 | 适用场景 |
| --- | --- | --- | --- |
| **内置语义工具类** | `@maple-design/ui-vue/utilities/style`（全量 `@maple-design/ui-vue/style` 已包含） | 语义文字前景（`mp-content-*`）、容器表面（`mp-surface-*`）、中性填充（`mp-fill-*`）、语义描边（`mp-border-*`）、海拔阴影（`mp-elevation--*`）及 `--mp-*` 主题变量 | 不接 UnoCSS / Tailwind 时直接使用，也可与原子化引擎配合使用 |
| **UnoCSS / Tailwind Preset** | `@maple-design/preset-unocss-vue` 或 `@maple-design/preset-tailwindcss-vue` | 完整布局（`mp-flex` / `mp-grid`）、数值间距与尺寸（`mp-p-16`、`1 = 1px`）、圆角、字号与响应式断点 | 需要完整原子化布局体系的项目（详见 [原子化配置](/zh-CN/guide/style/atomic-css/)） |

### 引入方式

- **完整引入项目**（已在入口导入 `@maple-design/ui-vue/style`）：已自动包含全部 `--mp-*` 主题变量与内置语义工具类，**无需**重复导入。
- **按需引入项目**（如使用 `MapleResolver`）：如需在业务模板中使用 `mp-content-primary`、`mp-surface-muted` 等内置语义工具类，在应用入口 `main.ts` 导入一次即可（**该入口内部已自动加载 `--mp-*` 主题 CSS 变量与海拔样式，无需额外导入其他变量文件**）：

```ts
// playground-ignore
// main.ts
import '@maple-design/ui-vue/utilities/style'
```

- **同时使用 UnoCSS / Tailwind 的项目**：请按 [原子化配置](/zh-CN/guide/style/atomic-css/) 配置 Preset 并在 `main.ts` 引入引擎样式（如 `import 'virtual:uno.css'`）。

### 章节导航

| 页面 | 内容 |
| --- | --- |
| [颜色工具类](/zh-CN/guide/style/color/) | 内置语义前景、表面、填充、边框与状态色类名 |
| [原子化配置](/zh-CN/guide/style/atomic-css/) | UnoCSS / Tailwind CSS 标准三步安装、配置与入口引入 |
| [常用写法](/zh-CN/guide/style/atomic-usage/) | Flex / 间距 / 尺寸 / 溢出 / 圆角等日常原子类速查 |
| [阴影与层级](/zh-CN/guide/style/) | 海拔阴影 `mp-elevation--0` … `mp-elevation--24` |
| [字体排版](/zh-CN/guide/style/typography/) | 字号 Token 与排版分工说明 |

色阶变量见 [色板](/zh-CN/guide/style/palette/)，不进入默认工具类包。

## 圆角与组件几何职责边界

- **自定义布局节点**：使用圆角原子类或 System 圆角变量（`--mp-sys-radius-sm / md / lg / pill`）。
- **组件默认圆角与品牌皮肤**：由主题预设（如 `Themes.default`、`Themes.firefly`）与组件公开圆角变量（`--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius`）统一驱动，详见 [主题定制](/zh-CN/themes/) 与 [设计变量](/zh-CN/guide/design-tokens/)。
- **单实例几何覆写**：使用组件 `shape` 属性（`'default' | 'rounded' | 'pill' | 'circle'`）表达双向局部几何形态，不要通过工具类强行覆盖组件外轮廓；`variant` 仅负责视觉填充与描边层级。

## 基础示例

### 基础用法

```demo
../example/basic.vue
```
