# Pagination

两端统一 API、交互与演示，支持按容器宽度自适应布局。

## 基础示例

### 基础与双向绑定

```demo
../example/demos/basic.vue
```

## 外观与状态

### 五档尺寸与阴影

```demo
../example/demos/size.vue
```

### 禁用与单页隐藏

```demo
../example/demos/disabled.vue
```

## 分页模式与信息

### 简洁模式

简洁模式直接用当前页输入框跳页。自定义页码、省略号和跳页框前后缀插槽用于完整模式。

```demo
../example/demos/simple.vue
```

### 更多页码与省略跳转

```demo
../example/demos/more-page-size.vue
```

### 总数、每页条数与跳页

输入页码后按 Enter 或移出焦点即可跳页。超出范围的整数取最近的有效页码，其他无效输入恢复为当前页。页码按钮可用 Tab、Enter、Space 操作，当前页带有 `aria-current="page"`。

比较三种分页附加能力。更改页码或每页条数时观察对应输出，数据总数与自动修正另行说明。

通过 `page-size-props.placement` 设置条数选择器的弹出方向，默认 `bottom-start`；空间不足时自动调整。这项配置不改变分页器自身的布局。

```demo
../example/demos/auxiliary-controls-comparison.vue
```

## 条数、跳转与按钮

### 自定义分页按钮与样式

```demo
../example/demos/custom-page-button.vue
```

## 响应式与数据变化

### 容器宽度与窄屏布局

容器宽度达到 compact-breakpoint 或更窄时，页码收起，仍可选择每页条数。设置 `:responsive="false"` 可保留完整页码。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。页码与上一页/下一页含义保持不变，默认前后图形跟随阅读方向。输入页码、禁用边界和选择不因方向切换而改变；自定义图形插槽由业务决定方向。

```demo
../example/demos/responsive.vue
```

### 数据变化与自动调整

`auto-adjust` 尽量保留原页面首条数据的位置。总数变为零时回到第一页；受控模式下由父组件接收页码更新。

```demo
../example/demos/auto-adjust.vue
```

### 完整功能交互

```demo
../example/demos/all.vue
```

## API

主值使用普通 `v-model`：`modelValue` 表示当前页码，从 1 开始；pageSize 仍独立控制每页条数。`defaultValue` 仅在创建时初始化非受控状态，之后修改不会重置当前值；初始化不触发 `update:modelValue`。提供 `modelValue` 时由父级控制，以受控值为准。

<!-- same-source-api:start -->

### Pagination Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| total | 数据总数（必填） | `number` | `—` |
| model-value | 当前页码，支持 v-model | `number` | `—` |
| default-value | 非受控初始页码 | `number` | `1` |
| page-size | 每页条数，支持 v-model:page-size | `number` | `—` |
| default-page-size | 非受控初始条数 | `number` | `10` |
| disabled | 禁用所有交互 | `boolean` | `false` |
| hide-on-single-page | 不足两页时隐藏 | `boolean` | `false` |
| simple | 显式启用简洁模式 | `boolean` | `false` |
| show-total | 显示总数 | `boolean` | `false` |
| show-more | 完整模式追加向后跳页按钮 | `boolean` | `false` |
| show-jumper | 完整模式显示独立跳转框；简洁模式已有页码输入 | `boolean` | `false` |
| show-page-size | 显示条数选择器 | `boolean` | `false` |
| page-size-options | 正整数条数选项 | `number[]` | `[10, 20, 30, 40, 50]` |
| page-size-props | 可选的条数 Select 受限配置；placement 默认 bottom-start，经 Select.triggerProps 交给 Trigger 自动定位；不能覆盖分页值、选项和尺寸 | `PaginationPageSizeProps` | `—` |
| size | 所有内部控件尺寸 | `'xs' / 'sm' / 'md' / 'lg' / 'xl'` | `'md'` |
| page-item-style | 数字页码基础样式 | `CSSProperties` | `—` |
| active-page-item-style | 叠加到当前数字页码的样式 | `CSSProperties` | `—` |
| base-size | 完整模式省略阈值的基础数 | `number` | `6` |
| buffer-size | 当前页两侧的页码数 | `number` | `2` |
| elevation | 页码按钮阴影；true 使用 2 级 | `boolean / number` | `false` |
| responsive | 按容器宽度自动切换简洁模式 | `boolean` | `true` |
| compact-breakpoint | 简洁模式的最大容器宽度，单位 px | `number` | `480` |
| auto-adjust | 条数变化时保留首条位置；总数减少时修正越界页码 | `boolean` | `true` |

分页总数、页码和每页条数使用 JavaScript 安全整数；超出安全范围的有限正数按最大安全整数处理，并在开发环境提示。为限制页码控件数量，base-size 最多按 201、buffer-size 最多按 100 处理，超出范围会在开发环境提示。

响应式布局在完整和简洁模式之间切换时保留跳页草稿，不会自动提交；两种模式均显示跳页输入框时保留焦点。用户按 Enter 或主动离开输入框时才提交。

键盘快跳后，如果原省略号按钮消失且目标页已生效，焦点移到当前页按钮；受控更新被拒绝或焦点已转移时不会抢焦点。

auto-adjust 只在创建后的 total 或 page-size 变化时请求调整，初始化时不会按总页数夹取 default-value 或受控 model-value；受控父组件可以拒绝调整请求。

### Pagination Events

| Event | Description | Arguments |
| --- | --- | --- |
| update:model-value | 请求更新页码 | `number` |
| change | 页码提交变化（与 update:modelValue 成对） | `number` |
| update:page-size | 请求更新条数 | `number` |
| page-size-change | 条数提交变化（与 update:page-size 成对） | `number` |

### Pagination Slots

| Slot | Description | Scope |
| --- | --- | --- |
| total | 总数 | `{ total: number }` |
| page-item | 数字页码 | `{ page: number }` |
| page-item-step | 上一页、下一页 | `{ type: 'previous' / 'next' }` |
| page-item-ellipsis | 省略跳转按钮 | `—` |
| jumper-prepend | 独立跳转框前缀 | `—` |
| jumper-append | 独立跳转框后缀 | `—` |

### Pagination Methods

| Method | Description |
| --- | --- |

<!-- same-source-api:end -->

## Types

```ts
import { Pagination, type PaginationProps, type PaginationInstance } from '@maple-design/ui-vue'
```

### PaginationPageSizeProps

每页条数选择器按已选文字与下拉箭头自适应宽度，两者之间仅保留条目间距，切换选项或语言时自动更新。可通过 `--mp-pagination-select-width` 自定义宽度。弹出菜单仍按选项内容独立计算宽度。

两端支持相同配置：`disabled?: boolean`、`placement?: 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end'`、`popupContainer?: string | HTMLElement | false`、`class?: string`、`style?: CSSProperties`。外层 disabled 优先。默认 placement 为 bottom-start。

请使用下方列出的配置属性。分页值、选项和尺寸分别使用 page-size、page-size-options、size。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-pagination-background-color-active` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-pagination-color-active` | `var(--mp-sys-color-content-accent)` | `color` |
| `--mp-pagination-background-color-disabled` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-pagination-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-pagination-color-focus` | `var(--mp-sys-color-accent)` | 组件样式 |
| `--mp-pagination-focus-offset` | `1px` | 组件样式 |
| `--mp-pagination-focus-space` | `3px` | `padding` |
| `--mp-pagination-focus-width` | `2px` | 组件样式 |
| `--mp-pagination-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-pagination-gap` | `var(--mp-sys-space-5)` | `gap` |
| `--mp-pagination-background-color-hover` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-pagination-icon-size` | `16px` | `height`, `width` |
| `--mp-pagination-input-width` | `32px` | `width` |
| `--mp-pagination-item-background-color` | `transparent` | `background` |
| `--mp-pagination-item-border-color` | `transparent` | `border` |
| `--mp-pagination-item-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-pagination-item-border-width` | `var(--mp-sys-control-border-width)` | `border` |
| `--mp-pagination-item-gap` | `var(--mp-sys-space-2)` | `gap`, `padding-inline-start` |
| `--mp-pagination-item-padding` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-pagination-select-width` | `max-content` | `width` |
| `--mp-pagination-size-lg` | `44px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-md` | `36px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-sm` | `28px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-xl` | `52px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-xs` | `24px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-pagination-touch-size` | `44px` | `min-height` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-pagination-background-color-active: var(--mp-sys-color-state-selected);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
