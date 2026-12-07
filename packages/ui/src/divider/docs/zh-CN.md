# Divider 分割线

用于分隔列表或布局中的内容区域。


## 基础示例

### 基础用法

用于分隔相邻的内容区域。

```demo
../example/demos/basic-usage.vue
```

## 布局与排列

### 垂直分割线

竖线文字的起点和终点分别是上、下；读屏软件通过 `aria-orientation` 识别分割方向。

设置 `orientation="vertical"`；父容器使用 flex 并提供可用高度。文字沿竖直方向排列。

```demo
../example/demos/vertical.vue
```

## 内容与展示

### 带文字

通过 `description` 添加文字，`text-align` 控制起点、居中和终点位置。切换 RTL 可观察逻辑起止方向。

```demo
../example/demos/with-desc.vue
```

### 线条尺寸、样式与颜色

让横线上方留 12px、下方留 24px，用 `:spacing="[12, 24]"`。要让线条两端分别缩进 8px 和 32px，用 `:inset="[8, 32]"`。切换到竖线时，缩进仍沿线条方向。

```demo
../example/demos/line-appearance-comparison.vue
```

## 自定义与插槽

### 自定义内容

默认插槽优先于 `description`，自定义内容的留白由调用方设置。

```demo
../example/demos/custom.vue
```

## 交互与控制

### 动态属性

切换方向、默认插槽文字、透明度和细线，观察属性更新及恢复。

```demo
../example/demos/live-properties.vue
```

## 内容与布局

### 内容占位与最小线宽

带文字、换行描述和默认插槽内容均正常占位，包括 spacing=0 时；后续正文不会被文字覆盖。

```demo
../example/demos/content-flow.vue
```

## API

### Divider Props

`inset` 和 `spacing` 都支持五档预设（`xs` 到 `xl`）、像素数或 CSS 长度。单值或单元素数组用于两端；分别指定两端时，数组中填写长度，如 `[8, "2rem"]`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `orientation` | 分割线自身的横纵朝向，默认 horizontal；不控制文字对齐 | `horizontal` \| `vertical` | `horizontal` |
| `type` | 线型。双线建议搭配至少 3px 的线宽。 | `solid` \| `dashed` \| `dotted` \| `double` | `solid` |
| `text-align` | 文字沿分割线的位置；start/end 为逻辑起止位置 | `start` \| `center` \| `end` | `center` |
| `description` | 文字描述；默认插槽优先 | `string` | — |
| `inset` | 沿线缩进。横线按阅读方向的起点、终点取值，竖线按上、下取值。 | `DividerSize` | — |
| `spacing` | 与相邻内容的外间距。横线按上、下取值，竖线按阅读方向的起点、终点取值。 | `DividerSize` | `md` |
| `thickness` | 有限线宽且至少 1，单位 px；未设置时使用主题默认 1px；hairline 优先 | `number` | — |
| `hairline` | 将主题线宽缩放为一半；默认主题下为 0.5px | `boolean` | `false` |
| `color` | 线条颜色；未设置时使用主题边框色 | `string` | — |
| `opacity` | 整个分割线（含文字）的不透明度，范围 0–1；0 保留布局 | `number` | — |

### Divider Slots

| 插槽名 | 说明 |
| --- | --- |
| `default` | 自定义分割线内容，优先于 description |

## Types

```ts
import { Divider, type DividerProps, type DividerInstance } from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-divider-border-width` | `1px` | `border-inline-start-width`, `border-top-width` |
| `--mp-divider-color` | `var(--mp-sys-color-border-default)` | `border-inline-start-color`, `border-top-color` |
| `--mp-divider-orientation-horizontal-inset-lg` | `32px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-md` | `24px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-sm` | `16px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-xl` | `40px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-xs` | `12px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-spacing-lg` | `24px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-md` | `16px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-sm` | `12px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-xl` | `32px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-xs` | `8px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-vertical-inset-lg` | `8px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-md` | `6px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-sm` | `4px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-xl` | `12px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-xs` | `2px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-spacing-lg` | `16px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-md` | `12px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-sm` | `8px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-xl` | `24px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-xs` | `4px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-text-align-inset` | `24px` | `height`, `width` |
| `--mp-divider-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-divider-text-padding` | `8px` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-divider-color: var(--mp-sys-color-border-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
