# 颜色工具类

内置语义颜色工具类统一带 `mp-` 前缀（Cedar 为 `c-`），与 `--mp-sys-color-*` 语义 Token 一一对应，无需接入 UnoCSS / Tailwind 即可使用。完整色阶见 [色板](/zh-CN/guide/style/palette/)。

### 引入方式

完整引入 `@maple-design/ui-vue/style` 时已自动包含；按需引入项目可在 `main.ts` 中导入一次（已自带 `--mp-*` 主题变量）：

```ts
// playground-ignore
// main.ts
import '@maple-design/ui-vue/utilities/style'
```

### 类名规则

| 类名 | 对应 CSS 变量 | 说明 |
| --- | --- | --- |
| `mp-content-primary` … `mp-content-decorative`、`mp-content-disabled` | `var(--mp-sys-color-content-primary)` … `var(--mp-sys-color-content-disabled)` | 文字与图标前景层级 |
| `mp-content-on-dark` / `mp-content-on-bright` | `var(--mp-sys-color-content-on-dark)` / `var(--mp-sys-color-content-on-bright)` | 深底 / 亮底反白或对比前景 |
| `mp-surface-page` / `mp-surface-default` / `mp-surface-raised` / `mp-surface-elevated` / `mp-surface-overlay` / `mp-surface-muted` / `mp-surface-disabled` | `var(--mp-sys-color-surface-*)` | 页面画布与容器表面底色 |
| `mp-fill-subtle` / `mp-fill-default` / `mp-fill-strong` | `var(--mp-sys-color-fill-*)` | 中性填充底色 |
| `mp-border-subtle` / `mp-border-default` / `mp-border-emphasis` / `mp-border-strong` | `var(--mp-sys-color-border-*)` | 语义边框颜色（需配合边框宽度与线型） |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)` | 状态色前景（含 `-hover` / `-pressed` / `-disabled` 态） |
| `mp-bg-transparent` | `transparent` | 透明背景 |

## 基础示例

### 基础用法

```demo
../example/basic.vue
```
