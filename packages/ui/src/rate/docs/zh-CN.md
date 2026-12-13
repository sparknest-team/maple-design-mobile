# 评分

用于对事物进行评级操作。

## 基础示例

### 基本使用

```demo
../example/demos/basic-usage.vue
```

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

```demo
../example/demos/appearance-lab.vue
```

### 禁用与只读

通过 `disabled` 属性将评分设置为禁止点击状态，`disabled-color` 设置禁用时图标的颜色。
通过 `readonly` 属性将评分设置为只读状态。

```demo
../example/demos/disabled-and-readonly.vue
```

## 内容与展示

### 尺寸与符号

```demo
../example/demos/sizes-and-symbols.vue
```

### 自定义评分图标尺寸与间隔

通过 `size` 属性设置评分图标的尺寸。
通过 `gap` 属性设置评分之间的间隔。

```demo
../example/demos/custom-rating-icon-size-and-gap.vue
```

### 使用半星

通过 `allow-half` 属性将评分设置为可半选，`half-icon` 属性设置半选时的样式。

```demo
../example/demos/half-star.vue
```

### 评分总数与清除

比较评分上限和重复选择时的清除行为；半星精度、键盘输入与受控值保持独立。

<details>
<summary>配置说明与使用限制</summary>

#### 可清空

通过 `clearable` 属性允许用户清空评分。

#### 自定义评分总数

通过 `count` 属性设置评分总数。

</details>

```demo
../example/demos/value-rules-comparison.vue
```

## 自定义与插槽

### 自定义评分图标样式

通过 `icon` 和 `empty-icon` 属性设置选中和未选中时的图标。
通过 `color` 和 `empty-color` 属性设置选中和未选中时的颜色。

```demo
../example/demos/custom-rating-icon-style.vue
```

## 交互与控制

### 交互状态切换

适用于评分反馈。调整禁用、只读，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

```demo
../example/demos/state-lab.vue
```

### 键盘与状态

```demo
../example/demos/keyboard.vue
```

### 监听事件

通过调用 `change` 事件完成其他交互逻辑。

> 评分组件的表单校验请使用 [FormItem 组件](/zh-CN/form-item/)。

```demo
../example/demos/listen-event.vue
```

## 编辑与确认

在弹窗中清空后，确认才会更新绑定值；取消会保留原值。

编辑方式依次取字段、FormItem、Form 的 `edit-mode`，默认 `direct`。弹出编辑时，确认保存草稿，取消保留原值。

需要校验保存操作时使用 `before-commit`。校验失败会保留编辑状态。

`read-pretty` 为独立布尔属性，与 `readonly`、`disabled` 同级；字段 > FormItem > Form 继承，显式 `false` 覆盖父级。默认 `false`。纯阅读不显示编辑器。

在 FormItem 中，`for` 与 Rate 的 `id` 匹配时，评分控件会使用表单标签作为无障碍名称；显式 `aria-label` 或 `aria-labelledby` 优先。默认的原生标签可在点击后聚焦未禁用的评分控件；阻止标签点击默认行为可取消该聚焦。

## API

### Rate Props

| 属性           | 说明                                              | 类型                             | 默认值     |
| -------------- | ------------------------------------------------- | -------------------------------- | ---------- |
| model-value    | 受控评分，配合 v-model；外部更新不发事件          | number                           | undefined  |
| default-value  | 非受控初值，只初始化一次                          | number                           | 0          |
| count          | 0 < count <= 1000；向下取整且至少 1；非法或超范围回退 5                    | number \| string                 | 5          |
| allow-half     | 半分步长                                          | boolean                          | false      |
| clearable      | 重复点击当前分数清空；键盘边界不会清空            | boolean                          | false      |
| empty-value | 清空时写入的值，省略时返回 0 | `number \| null \| (() => number \| null)` | `undefined` |
| grading        | 固定五级表情评分，优先于插槽和图标                | boolean                          | false      |
| disabled       | 禁用；缺省继承表单，显式 false 覆盖               | boolean                          | undefined  |
| status | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus` | undefined |
| readonly       | 只读且可聚焦；缺省继承表单                        | boolean                          | undefined  |
| aria-label     | 评分的业务无障碍名称                              | string                           | undefined  |
| size           | 图标尺寸；数字/数字字符串为 px，带单位为 CSS 长度 | number \| string                 | 样式默认值 |
| gap            | 图标间距；数字/数字字符串为 px，带单位为 CSS 长度 | number \| string                 | 样式默认值 |
| color          | 选中颜色，或按每个图标分值的递增阈值映射          | string \| Record<string, string> | undefined  |
| empty-color    | 未选中颜色                                        | string                           | undefined  |
| disabled-color | 禁用时覆盖选中/未选中颜色                         | string                           | undefined  |
| icon           | 选中图标                                          | string \| Component              | 星形       |
| half-icon      | 半选图标                                          | string \| Component              | 半星       |
| empty-icon     | 未选中图标                                        | string \| Component              | 空星       |
| ripple         | 点击水波纹                                        | boolean                          | true       |
| `empty-values` | 判为空值的列表。字段优先于 FormItem 和 Form，显式列表整体替换继承值。内置必填校验使用此列表。 [空值规则](/zh-CN/guide/empty-values/) | `readonly unknown[]` | 继承 |
| `empty-text` | 纯阅读模式下空值的占位文字。字段优先于 FormItem 和 Form；自定义 read 插槽优先，空字符串有效。 | `string` | `'-'` |

size/gap 不接受 xs/sm/md/lg/xl 档位；省略或非法值保留样式默认值。size 要求正数，gap 允许 0；负间距回退样式默认值。CSS var/calc/min/max/clamp 长度可用。评分按 1 或 0.5 步长归一至 0～count；非有限评分显示 0，不反向改写外部值。

before-commit 使用 ({ value, previousValue }, done, { signal }) 协议；可返回布尔或 Promise，也可调用 done 完成。同步返回 undefined 会等待 done；signal 取消后旧结果不再提交。普通 change 只通知，不等待返回值。

### Rate Events

| 事件               | 参数          | 说明                                      |
| ------------------ | ------------- | ----------------------------------------- |
| update:model-value | value: number \| null | 用户产生新值                              |
| change             | value: number \| null | 新值确认；相同值不重复通知                |
| hover-change       | value: number \| null | 鼠标预览改变；离开/失焦/禁用/只读重置为 0 |

已处理的评分键盘操作会清除鼠标悬浮预览；存在预览时发送一次 hover-change(0)。受控父级拒绝评分更新时，显示仍以外部值为准。再次移动鼠标可以继续预览，未处理的按键不清除预览。

### Rate Slots

| 插槽      | 参数                     | 说明                                           |
| --------- | ------------------------ | ---------------------------------------------- |
| character | { index, value, active } | index 从 0 开始，value 从 1 开始；active 表示整颗已选，替换评分符号 |
| read | { value, text } | 自定义阅读内容，保留 nullable 模型 |

优先级：grading > character > icon/half-icon/empty-icon > 默认图标。字符串图标需要全局注册；组件值无需注册。

character 的 active 仅表示整颗已选：例如 1.5 分时第二颗 active 为 false，其外层带半选类，负责半分视觉；read 收到 { value, text }，保留 null/undefined，text 是共享格式化文本。自定义 read 优先于 empty-text，不把空值替换成数值 0。character 和 read 不承担业务任务执行。

### Rate Methods

focus() 聚焦评分，blur() 移除焦点。只读仍可聚焦，禁用移出 Tab 序列。方向键增减、Home 清零、End 满分；子控件键盘事件和 Alt/Ctrl/Meta 组合键不被接管。触屏点击与鼠标点击遵循相同半选、清空规则。

公共 focus/blur 从首次挂载即可调用。focus 会打开可编辑的延迟编辑器，等待其就绪后定位；禁用、只读或纯阅读时不因此打开。blur 只失焦当前目标，不重新打开。保存的方法不会绑定旧编辑器，关闭、切换模式、停用或卸载会取消排队调用。

## Types

```ts
import { Rate, type RateProps, type RateInstance } from '@maple-design/ui-vue'
```

## CSS Variables

Cedar 默认使用金色星形与紧凑间距；Maple 默认使用主题主色与更大的触控间距。两端同名 CSS 变量具有相同用途，默认值可以不同。

`transition-duration` 控制 hover/颜色过渡，`scale-duration` 控制选中动画，`transition-timing-function` 控制缓动。低动态偏好下关闭非必要动画；`size` / `gap` Prop 会覆盖当前实例的对应 Token。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-rate-action-padding` | `4px` | `padding` |
| `--mp-rate-active-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-rate-active-scale` | `1.2` | `transform` |
| `--mp-rate-disabled-color` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-rate-empty-color` | `var(--mp-color-text)` | `color` |
| `--mp-rate-error-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-rate-focus-color` | `var(--mp-sys-color-action-primary)` | `outline` |
| `--mp-rate-focus-offset` | `2px` | `outline-offset` |
| `--mp-rate-focus-width` | `2px` | `outline` |
| `--mp-rate-gap` | `0px` | `margin-inline-end` |
| `--mp-rate-min-height` | `0px` | `min-height` |
| `--mp-rate-scale-duration` | `250ms` | `animation` |
| `--mp-rate-size` | `24px` | `font-size` |
| `--mp-rate-status-danger-color` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-rate-status-default-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-rate-status-info-color` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-rate-status-primary-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-rate-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-rate-status-success-color` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-rate-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-rate-status-warning-color` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-rate-transition-duration` | `250ms` | `transition` |
| `--mp-rate-transition-timing-function` | `ease` | `animation`, `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-rate-action-padding: 4px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
