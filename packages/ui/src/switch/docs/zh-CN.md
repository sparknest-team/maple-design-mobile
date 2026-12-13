# Switch

## 基础示例

### 双向绑定与默认值

```demo
../example/demos/basic.vue
```

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于即时生效的开关设置。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

```demo
../example/demos/appearance-lab.vue
```

## 自定义与插槽

### 自定义颜色

```demo
../example/demos/custom-color.vue
```

### 自定义文字

开关继承来源 dir：未选中手柄位于阅读起点，选中后向阅读终点移动。Space/Enter 仍表示切换；方向变化本身不改变业务值，禁用、只读和 loading 时不提交切换。

```demo
../example/demos/custom-text.vue
```

### 自定义图标

```demo
../example/demos/custom-icon.vue
```

### 水波与滑块阴影

```demo
../example/demos/custom.vue
```

## 交互与控制

### 交互状态对比

表单内的开关默认继承 FormItem 或 Form 的禁用状态。给单个开关设置 `:disabled="false"` 可以让它保持可用。

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于即时生效的开关设置。调整禁用、只读，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

```demo
../example/demos/state-lab.vue
```

### 加载中

```demo
../example/demos/loading.vue
```

### 焦点与事件顺序

```demo
../example/demos/events.vue
```

### 自定义值与事件

```demo
../example/demos/custom-value.vue
```

## 异步与动态数据

### 异步允许、阻止与异常

用 `before-change` 返回布尔值或 Promise 来决定是否切换。等待期间开关显示加载状态并设置 `aria-busy`，重复点击不会发起第二次请求。

```demo
../example/demos/switch-interception.vue
```

## API

<!-- same-source-api:start -->

### Switch Props

使用普通 `v-model`。`modelValue` 表示开关的实际值，类型与 checkedValue/uncheckedValue 一致；`defaultValue` 仅在创建时初始化非受控值，后续修改不会重置当前状态。显式绑定值优先，初始化不发出 `update:modelValue`。

| Prop             | 含义                                                         | 类型                                                                 | 默认值    |
| ---------------- | ------------------------------------------------------------ | -------------------------------------------------------------------- | --------- |
| model-value      | 受控值；省略时内部管理                                       | string / number / boolean                                            | undefined |
| default-value    | 非受控初始实际值，仅创建时读取；省略时使用 uncheckedValue    | string / number / boolean                                            | undefined |
| clearable        | 弹出编辑时显示清空操作                                       | boolean                                                              | false     |
| empty-value      | 清空后提交的值，可传值或工厂函数                             | SwitchValue \| null \| (() => SwitchValue \| null)                   | undefined |
| empty-values | 空值识别列表；完整覆盖继承配置。[空值规则](/zh-CN/guide/empty-values/) | readonly unknown[] | 继承字段空值策略 |
| empty-text | 阅读空文案；字段 > FormItem > Form | string | - |
| edit-mode        | 编辑模式；未设置时继承 FormItem/Form，平台值域见编辑模式说明 | FieldEditMode<br>`'direct' \| 'popup'` | undefined |
| read-pretty      | 纯阅读展示，独立于 readonly                                  | boolean                                                              | undefined |
| before-commit    | 编辑层保存前的可取消拦截器                                   | BeforeFieldCommit                                                    | undefined |
| open             | 编辑层受控打开状态                                           | boolean                                                              | undefined |
| default-open     | 编辑层非受控初始状态                                         | boolean                                                              | false     |
| popup-container  | 编辑层挂载容器                                               | PopupContainer                                                       | undefined |
| checked-value    | 选中值                                                       | string / number / boolean                                            | true      |
| unchecked-value  | 未选中值                                                     | string / number / boolean                                            | false     |
| variant          | 视觉变体                                                     | `'default' \| 'outline' \| 'tonal' \| 'line'`                        | `'default'` |
| shape            | 几何形状；默认跟随主题 `--mp-switch-border-radius`           | `'default' \| 'rounded' \| 'pill'`                                   | `'default'` |
| size             | 开关尺寸。Cedar 继承表单或全局尺寸（xs/sm 使用 sm，lg/xl 使用 lg），Maple 使用 md。 | sm / md / lg                                                         | undefined |
| status | 选中态语义色彩状态；省略保持默认外观 | SemanticStatus | undefined |
| disabled         | 禁用；表单禁用也阻止交互 优先取本字段，其次 FormItem、Form；显式 false 可覆盖继承值。 | boolean                                                              | undefined |
| readonly         | 只读；仍可聚焦与通知 click，不切换 优先取本字段，其次 FormItem、Form；显式 false 可覆盖继承值。 | boolean                                                              | undefined |
| loading          | 加载中；禁止 click 和切换                                    | boolean                                                              | false     |
| before-change    | 切换拦截器，不是事件                                         | (payload, done, context) => boolean / void / Promise<boolean / void> | —         |
| checked-text     | 选中文案                                                     | string                                                               | —         |
| unchecked-text   | 未选中文案                                                   | string                                                               | —         |
| checked-color    | 选中轨道颜色                                                 | string                                                               | —         |
| unchecked-color  | 未选中轨道颜色                                               | string                                                               | —         |
| loading-color    | 加载图标颜色                                                 | string                                                               | —         |
| ripple           | 点击波纹                                                     | boolean                                                              | true      |
| handle-elevation | 滑块阴影，true 等级 2，数字取整数并限制 0～24                | boolean / number                                                     | true      |

before-change 使用 (payload, done, context)。返回 true、调用 done() 或 Promise 兑现为非 false 结果时允许切换；返回 false、done(false)、抛错、Promise 兑现为 false 或拒绝均取消。同步 void 等待 done，`Promise<void>` 正常完成允许。等待期间自动 loading，重复输入被阻止；延迟编辑模式下确认按钮也会禁用，仍可关闭编辑器取消操作。异常按许可取消处理，不新增报错事件。
等待期间卸载、KeepAlive 停用、值被外部更新、禁用/只读/loading 状态改变时，旧结果失效。
受控模式仅发送更新请求；父级更新 model-value 后才改变选中状态。省略 model-value 时使用内部状态。

### Switch Events

| 事件               | 参数与时机                                           |
| ------------------ | ---------------------------------------------------- |
| click              | (event: Event)，允许点击时，拦截前                   |
| update:model-value | (nextValue: SwitchValue)，允许切换后，先于 change    |
| change             | (nextValue: SwitchValue, event?: Event)，每次提交一次 |
| focus              | (event: FocusEvent)，获得焦点                        |
| blur               | (event: FocusEvent)，失去焦点                        |

支持 Enter、Space；按键长按重复不重复切换。disabled/loading 不触发 click 或值变化；readonly 可通知 click，但不执行拦截器。
外部 model-value 更新不会额外触发 change。

### Switch Slots

| 插槽           | 说明                                                 | 参数 |
| -------------- | ---------------------------------------------------- | ---- |
| checked        | 选中文案，优先于 checked-text；line 与 sm 不展示     | —    |
| unchecked      | 未选中文案，优先于 unchecked-text；line 与 sm 不展示 | —    |
| checked-icon   | 选中滑块图标，loading 时被加载图标替代               | —    |
| unchecked-icon | 未选中滑块图标，loading 时被加载图标替代             | —    |

### Switch Methods

无公开方法。

<!-- same-source-api:end -->

## Types

```ts
import { Switch, type SwitchProps, type SwitchInstance } from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-switch-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-switch-checked-text-color` | `var(--mp-switch-text-color)` | `color` |
| `--mp-switch-disabled-opacity` | `0.5` | `opacity` |
| `--mp-switch-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-switch-focus-width` | `2px` | `box-shadow` |
| `--mp-switch-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-switch-gap` | `var(--mp-sys-space-2)` | `inset-inline-start`, `padding-inline` |
| `--mp-switch-handle-background` | `var(--mp-sys-color-surface-default)` | `background`, `color` |
| `--mp-switch-handle-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-switch-handle-size` | `16px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--mp-switch-height` | `24px` | `height` |
| `--mp-switch-hit-area` | `0px` | `inset` |
| `--mp-switch-line-handle-size` | `20px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--mp-switch-line-height` | `12px` | `height` |
| `--mp-switch-loading-duration` | `1s` | `animation` |
| `--mp-switch-outline-border-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border` |
| `--mp-switch-outline-border-width` | `2px` | `border` |
| `--mp-switch-ripple-duration` | `400ms` | `animation` |
| `--mp-switch-ripple-scale` | `2.4` | `transform` |
| `--mp-switch-shadow-color` | `#0003` | 组件样式 |
| `--mp-switch-size-lg-scale` | `1.2` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--mp-switch-size-sm-scale` | `0.8` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--mp-switch-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-switch-status-danger-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-danger-handle-color` | `var(--mp-switch-status-danger-color)` | `color` |
| `--mp-switch-status-danger-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-default-color` | `var(--mp-color-black)`<br>`rgb(var(--mp-gray-9))` (`:root[maple-theme='dark']`) | `background`, `border-color`, `color` |
| `--mp-switch-status-default-handle-background` | `var(--mp-switch-handle-background)`<br>`var(--mp-sys-color-surface-default)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-switch-status-default-handle-color` | `var(--mp-switch-status-default-color)`<br>`var(--mp-sys-color-content-primary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-default-text-color` | `var(--mp-sys-color-content-on-dark)`<br>`var(--mp-sys-color-content-on-bright)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-switch-status-info-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-info-handle-color` | `var(--mp-switch-status-info-color)` | `color` |
| `--mp-switch-status-info-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-switch-status-primary-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-primary-handle-color` | `var(--mp-switch-status-primary-color)` | `color` |
| `--mp-switch-status-primary-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-secondary-color` | `rgb(var(--mp-gray-7))`<br>`rgb(var(--mp-gray-4))` (`:root[maple-theme='dark']`) | `background`, `border-color`, `color` |
| `--mp-switch-status-secondary-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-secondary-handle-color` | `var(--mp-switch-status-secondary-color)` | `color` |
| `--mp-switch-status-secondary-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-switch-status-success-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-success-handle-color` | `var(--mp-switch-status-success-color)` | `color` |
| `--mp-switch-status-success-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-status-tertiary-color` | `rgb(var(--mp-gray-6))`<br>`rgb(var(--mp-gray-2))` (`:root[maple-theme='dark']`) | `background`, `border-color`, `color` |
| `--mp-switch-status-tertiary-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-tertiary-handle-color` | `var(--mp-switch-status-tertiary-color)`<br>`var(--mp-sys-color-content-secondary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-tertiary-text-color` | `var(--mp-sys-color-content-on-dark)`<br>`var(--mp-sys-color-content-primary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-switch-status-warning-handle-background` | `var(--mp-switch-handle-background)` | `background` |
| `--mp-switch-status-warning-handle-color` | `var(--mp-switch-status-warning-color)` | `color` |
| `--mp-switch-status-warning-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-switch-text-color` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-switch-tonal-handle-color` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-switch-tonal-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-switch-tonal-track-background` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-switch-tonal-unchecked-handle-background` | `var(--mp-sys-color-content-secondary)` | `background` |
| `--mp-switch-track-active-background` | `var(--mp-sys-color-action-primary)` | `background`, `border-color` |
| `--mp-switch-track-background` | `var(--mp-sys-color-content-secondary)` | `background` |
| `--mp-switch-track-error-background` | `var(--mp-sys-color-content-danger)` | `background`, `border-color` |
| `--mp-switch-width` | `40px` | `min-width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-switch-border-radius: var(--mp-sys-radius-pill);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 `prefers-reduced-motion: reduce`；减少动效不会阻止加载状态或关闭事件更新。

### 轨道与滑块颜色

| 变量后缀（--mp-switch-） | system 默认角色   | 职责                                     |
| ------------------------ | ----------------- | ---------------------------------------- |
| track-background         | content-secondary | 普通未选中实心轨道                       |
| track-active-background  | content-brand     | 选中轨道及键盘焦点环                     |
| track-error-background   | content-danger    | 可交互错误轨道及 tonal 错误边框          |
| handle-background        | surface-default   | 普通／选中／错误滑块底色                 |
| handle-color             | content-brand     | 普通／选中／错误滑块图标色               |
| text-color               | surface-default   | 实心轨道上的文字色                       |
| checked-text-color       | switch-text-color | 选中轨道文字；错误态仍遵循原有前景优先级 |
| tonal-track-background   | surface-muted     | tonal 未选中轨道底色                     |
| tonal-border-color       | content-secondary | tonal 未选中边框及滑块底色               |
| tonal-text-color         | content-secondary | tonal 未选中轨道文字               |
| tonal-handle-color       | surface-default   | tonal 未选中滑块图标               |

默认值引用对应 system 角色，例如 var(--mp-sys-color-content-secondary)。tonal 未选中时使用 tonal-text-color / tonal-handle-color；需要全变体定制时请同时覆盖普通和 tonal 前景。可交互错误态使用普通文字／滑块配对，disabled / loading 抑制错误色。自定义轨道颜色需自行验证前景对比。
