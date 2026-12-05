# 级联选择器

逐级选择地区、部门等树形数据。

## 选择地区

### 保存完整路径

选择西湖区后，绑定值包含省、市、区三级编码。

```demo
../example/demos/placeholder.vue
```

### 只保存末级值

绑定值只包含最后选中的编码。不同分支可能使用相同编码时，请开启 `path-mode` 保存完整路径。

```demo
../example/demos/placeholder-path-mode.vue
```

### 多选与确认

点复选框选择或取消，点文字进入下一级。弹窗多选默认在确认后提交；取消会保留上次提交的值。

```demo
../example/demos/placeholder-multiple.vue
```

## 搜索与编辑

### 按路径搜索

默认按路径上的名称匹配。设置 `:search-fields="['label', 'value']"` 可同时搜索名称和编码。

```demo
../example/demos/case-sensitive.vue
```

### 只从图标展开

需要让用户选中并复制字段文字时，可把打开区域设为右侧图标。

展开后按 ↓ 进入选项，上下键移动，左右键按阅读方向进入子级或返回父级，空格选择，Tab 离开。搜索框中的左右键可移动光标。自定义选项里的按钮或链接可以独立操作。

在 Shadow DOM 中使用搜索时，可设置 `:popup-container="false"` 让弹层与输入框位于同一个根中，保留 `aria-controls` 与单选搜索的 `aria-activedescendant` 关联。

```demo
../example/demos/open-trigger-target.vue
```

### 禁用、只读与错误状态

```demo
../example/demos/state-lab.vue
```

### 控制弹层的位置

用 `trigger-props` 设置位置和偏移，用 `v-model:open` 控制展开。

```demo
../example/demos/passthrough-options.vue
```

## 异步数据与独立面板

### 按需加载下一级

展开分组后调用 `done(children)` 填入子项。请求失败时调用 `done()`，用户可以再次展开重试。

```demo
../example/demos/load-more.vue
```

### 用已保存的 ID 显示设备名称

先有设备路径，再加载选项。通过 `field-names` 指定接口中的名称、编码和子节点字段。

```demo
../example/demos/async-devices.vue
```

### 独立选择面板

直接在页面中展示选项。切换多选和路径模式，观察下方绑定值。

```demo
../example/demos/panel-review.vue
```

### 字段外观

```demo
../example/demos/appearance-lab.vue
```

## API

### Cascader Props

| 属性 | 说明 | 类型 | 默认值 |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------ |
| need-confirm | 仅弹出编辑模式生效。单选默认点选即提交并关闭，设为 true 时先编辑草稿、再点确认；多选默认保留确认。提交仍执行表单校验和 before-commit，拒绝时不关闭。 | `boolean` | 单选 `false`；多选 `true` |
| `model-value` | 受控选中值，支持 v-model | `CascaderBaseValue` | `undefined` |
| `default-value` | 非受控初始选中值，仅初始化时读取 | `CascaderBaseValue` | 单选：path-mode 时为 `undefined`，否则为 `''`；多选：`[]` |
| `open` | 受控展开状态，支持 v-model:open | `boolean` | `undefined` |
| `default-open` | 非受控初始展开状态，仅初始化时读取 | `boolean` | `false` |
| `open-trigger-target` | 打开面板的点击区域：field 为整个字段，icon 仅右侧选择按钮。清除、移除等独立操作除外；不影响键盘展开和受控 open。 | `'field' \| 'icon'` | `'field'` |
| `input-value` | 受控搜索文本，独立于选中值，支持 v-model:input-value | `string` | `undefined` |
| `default-input-value` | 非受控初始搜索文本，独立于选中值，仅初始化时读取 | `string` | `''` |
| `multiple` | 多选；默认启用搜索 | `boolean` | `false` |
| `size` | 完整支持 xs、sm、md、lg、xl，未设置时继承分组与表单 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `md` |
| `variant` | filled、outline、standard；未设置时继承 InputGroup | `FieldDecoratorVariant`<br>`'filled' \| 'outline' \| 'standard'` | `outline` |
| `disabled` | 禁用状态；显式值优先于继承的 Form / Group 状态 | `boolean` | `undefined` |
| `readonly` | 只读状态；显式值优先于继承的 Form / Group 状态 | `boolean` | `undefined` |
| `error` | 错误状态；显式值优先于继承的 Form / Group 状态 | `boolean` | `undefined` |
| `placeholder` | 占位文本 | `string` | `—` |
| `hint` | 是否启用浮动提示 | `boolean` | `false` |
| `line` | 是否显示 standard 变体的下划线 | `boolean` | `true` |
| `text-color` | 逐实例自定义文字颜色；静态主题优先使用 token | `string` | `—` |
| `focus-color` | 逐实例自定义聚焦颜色；静态主题优先使用 token | `string` | `—` |
| `blur-color` | 逐实例自定义未聚焦颜色；静态主题优先使用 token | `string` | `—` |
| `loading` | 加载时暂停选择、清空、标签移除与确认；保留已有值，搜索和关闭仍可用。 | `boolean` | `false` |
| `loading-mode` | 字段加载展示：默认指示器或底部不定进度线。 | `default / line` | `default` |
| `search-fields` | 内置路径搜索字段，默认 label；自定义过滤回调优先。 | `readonly OptionSearchField[]`<br>`OptionSearchField: 'label' \| 'value'` | `['label']` |
| `read-pretty` | 统一纯阅读状态，省略时继承 FormItem / Form；独立于只读和禁用。 | `boolean` | `undefined` |
| `empty-value` | 清空输出覆盖，不改变空值识别策略。 | `CascaderProps['emptyValue']` | `undefined` |
| `before-commit` | 确认前调用 ({ value, previousValue }, done, { signal })；布尔、Promise 或 done 完成，同步 undefined 等待 done。 | `BeforeFieldCommit` | `undefined` |
| `show-tags` | 多选值以标签展示；false 改用分隔文本 | `boolean` | `true` |
| `separator` | show-tags=false 时的多选分隔符 | `string` | `,` |
| `text-align` | 文字对齐 left / center / right；未设置时继承 FormItem 的 content-align，独立使用默认阅读起点 start | `'left' \| 'center' \| 'right'` | `-` |
| `max-tag-count` | 有限非负整数；0 不限制标签展示数量。 | `number` | `0` |
| `tag-nowrap` | 标签单行显示；长文字省略、删除图标保留，标签行可横向滚动；悬停、聚焦或点按省略正文查看全文 | `boolean` | `false` |
| `popup-container` | 选择器、元素、返回元素的函数或 false（原地渲染） | `PopupContainer` | `—` |
| `trigger-props` | Menu 的 Trigger 属性；展开状态由字段控制 | `TriggerProps` | `—` |
| `virtual-list-props` | Menu / List 的虚拟列表参数 | `VirtualListProps` | `—` |
| `search-delay` | 有限非负搜索防抖毫秒数。 | `number` | `500` |
| `format-label` | 格式化已选标签；VNode 使用 label 插槽 | `function` | `—` |
| `clearable` | 允许清除，保留禁用的已选项 | `boolean` | `false` |
| `options` | 树形选项；叶值模式要求叶值唯一，路径模式可区分不同分支 | `CascaderOption[]` / `(query, { signal }) => Array / Promise` | `undefined` |
| `field-names` | value、label、disabled、children、isLeaf、tagProps、render 的字段映射 | `CascaderFieldNames` | `—` |
| `path-mode` | true 返回完整路径；false 返回选中节点的值 | `boolean` | `false` |
| `check-strictly` | 允许选中父节点；多选不关联父子节点 | `boolean` | `false` |
| `filterable` | 开启搜索 | `boolean` | `单选 false / 多选 true` |
| case-sensitive | 内置本地过滤是否区分大小写，自定义过滤函数优先 | boolean | false |
| `filter-option` | 接收搜索词和原始节点 | `(input, option) => boolean` | `—` |
| `expand-trigger` | Menu / List 的展开交互：click 或 hover | `string` | `click` |
| `expand-child` | 展开到首个子节点 | `boolean` | `false` |
| `load-more` | 异步加载子节点；完成后调用 done(children)，失败调用 done() 以允许重试 | `(option, done) => void` | `—` |
| `fallback-option` | 尚未加载的值如何反显 | `boolean or (value) => { value, label }` | `true` |
| `search-option-only-label` | 搜索结果仅显示节点标签，不显示路径 | `boolean` | `false` |
| `auto-fit-popup-width` | Menu 是否与字段等宽 | `boolean` | `false` |
| `edit-mode` | 字段展示；未指定时继承 FormItem / Form | `direct / popup` | `popup` |
| `popup-props` | 弹层外观；展开状态、底部位置和挂载时机由扩展接管 | `PopupProps` | `{}` |
| `empty-values` | 用于识别空值的列表 | `readonly unknown[]` | 继承表单 |
| `empty-text` | 纯阅读时的空值文案 | `string` | `'-'` |

### Cascader Events

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| `update:modelValue / change` | 提交选中值 | `value` |
| `update:open / open-change` | 请求展开或关闭 | `open` |
| `update:inputValue / input-value-change` | 搜索文字变化 | `text` |
| `search` | 执行搜索 | `text` |
| `clear` | 清空选择 | `event` |
| `focus / blur` | 字段获得或失去焦点 | `event` |
| `keydown` | 按键；可调用 preventDefault() 阻止默认处理 | `event` |
| `load-error` | 加载根选项失败 | `error` |

### Cascader Methods

| 名称 | 说明 | 返回值 |
| --- | --- | --- |
| `focus()` | 聚焦字段 | `void` |
| `blur()` | 移开焦点 | `void` |
| `refresh()` | 重新请求异步选项，保持当前展开状态 | `Promise<void>` |

### Cascader Slots

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| `option` | 自定义候选项，data.raw 为原始数据 | `{ data }` |
| `label` | 自定义已选标签 | `{ data }` |
| `selected` | 替换已选内容 | — |
| `read` | 纯阅读内容 | `{ value, text }` |
| `prefix / suffix` | 字段前后内容 | — |
| `empty` | 无候选项时显示 | — |
| `clear-icon` | 清空图标 | `{ clear }` |
| `arrow-icon` | 展开图标 | `{ focus, menuOpen }` |
| `loading-icon / search-icon` | 加载或搜索图标 | — |

### CascaderPanel Props

| 参数名 | 描述 | 类型 | 默认值 |
| ------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------: |
| path-mode | 绑定值是否为路径 | `boolean` | `false` |
| multiple | 是否为多选状态（多选模式默认开启搜索） | `boolean` | `false` |
| model-value **(v-model)** | 绑定值 | `CascaderPanelProps['modelValue']` | `-` |
| default-value | 默认值（非受控状态） | `CascaderPanelProps['modelValue']` | `'' \| undefined \| []` |
| options | 级联选择器的选项 | `CascaderOption[]` | `[]` |
| expand-trigger | 展开下一级的触发方式 | `string` | `'click'` |
| check-strictly | 是否开启严格选择模式 | `boolean` | `false` |
| load-more | 数据懒加载函数，传入时开启懒加载功能 | `(  option: CascaderOption,  done: (children?: CascaderOption[]) => void) => void` | `-` |
| field-names | 自定义 `CascaderOption` 中的字段；当选项值为对象时，也用其中的 `value` 作为键属性 | `CascaderFieldNames` | `-` |
| expand-child | 是否展开子菜单 | `boolean` | `false` |

### CascaderPanel Events

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| `update:modelValue / change` | 面板选中值变化 | `CascaderPanelProps['modelValue']` |

### CascaderPanel Slots

| 插槽名 |         描述         | 参数 |
| ------ | :------------------: | ---- |
| empty  | 选项为空时的显示内容 | -    |

## Types

```ts
import {
  Cascader,
  CascaderPanel,
  type CascaderProps,
  type CascaderInstance,
  type CascaderPanelProps,
  type CascaderPanelInstance,
} from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-cascader-checkbox-bg-hover` | `var(--mp-color-fill-3)` | `background-color` |
| `--mp-cascader-font-item-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-cascader-item-bg-active` | `transparent` | `background`, `background-color` |
| `--mp-cascader-item-bg-disabled` | `transparent` | `background-color` |
| `--mp-cascader-item-bg-disabled-active` | `var(--mp-color-fill-2)` | `background-color` |
| `--mp-cascader-item-bg-hover` | `var(--mp-color-fill-2)` | `background`, `background-color` |
| `--mp-cascader-item-check-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-cascader-item-check-size` | `var(--mp-sys-font-size-md)` | `height`, `width` |
| `--mp-cascader-item-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-cascader-item-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-cascader-item-text-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-cascader-item-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-cascader-item-text-color-disabled-active` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-cascader-item-text-color-hover` | `var(--mp-cascader-item-text-color)` | `color` |
| `--mp-cascader-margin-checkbox-right` | `var(--mp-sys-space-4)` | `margin-inline-end` |
| `--mp-cascader-margin-item-icon-left` | `var(--mp-sys-space-5)` | `margin-inline-start` |
| `--mp-cascader-option-min-width` | `100px` | `min-width` |
| `--mp-cascader-padding-item-left` | `var(--mp-sys-space-5)` | `padding-inline-end`, `padding-inline-start` |
| `--mp-cascader-padding-item-right` | `var(--mp-sys-space-5)` | `margin-inline-end`, `padding-inline-end` |
| `--mp-cascader-panel-column-max-height` | `200px` | `max-height` |
| `--mp-cascader-panel-column-min-width` | `120px` | `min-width` |
| `--mp-cascader-popup-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-cascader-popup-box-shadow` | `0 4px 10px rgba(0, 0, 0, 0.1)` | `box-shadow` |
| `--mp-cascader-popup-color-border` | `var(--mp-color-fill-3)` | `border`, `border-inline-end`, `border-top` |
| `--mp-cascader-popup-max-height` | `200px` | `height` |
| `--mp-cascader-popup-padding-vertical` | `var(--mp-sys-space-2)` | `padding`, `padding-block-end` |
| `--mp-cascader-size-item-height` | `36px` | `height`, `line-height` |
| `--mp-cascader-size-item-icon` | `12px` | `height`, `width` |
| `--mp-cascader-slide-margin` | `120px` | `margin-inline-start` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-cascader-font-item-size: var(--mp-sys-font-size-md);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
