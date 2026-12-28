# 颜色 Color

语义色工具类，前缀 `mp-`（Cedar 为 `c-*`），变量 `--mp-*`。  
完整色阶见 [色板 Palette](/zh-CN/guide/style/palette/)。

引入：

```js
// playground-ignore
import '@maple-design/ui-vue/utilities/style'
```

### 类名规则

| 类名                                                                 | 变量                                                |
| -------------------------------------------------------------------- | --------------------------------------------------- |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)`                            |
| `mp-*-hover` / `mp-*-pressed` / `mp-*-disabled`                      | 5 / 7 / 3 号                                        |
| `mp-bg-primary` 等                                                   | `var(--mp-{hue}-1)`                            |
| `mp-content-primary` … `mp-content-decorative`                                            | `var(--mp-sys-color-content-primary)` … `var(--mp-sys-color-content-decorative)` |
| `mp-surface-muted` … `mp-fill-strong`                                            | `var(--mp-color-fill-*)`                            |
| `mp-border-subtle` … `mp-border-strong`                            | `var(--mp-color-border-*)`                          |
| `mp-surface-default` / `mp-surface-page` / `mp-surface-raised`                                    | `bg-white` / `bg-1` / `bg-2`                        |

`mp-info` 映射 `--mp-info-*`。移动端示例见左侧预览。

## 基础示例

### 基础用法

```demo
../example/basic.vue
```
