# Mention

用于在输入中提及某人或某事，常用于发布、聊天或评论功能。

## 基础示例

### 基础用法

用于在输入中提及某人或某事，常用于发布、聊天或评论功能。

```demo
../example/demos/basic.vue
```

### 原子提及与值反显

启用 `atomic` 后，选中的提及作为整体编辑和删除。模型使用 `@[编码后的 ID]` 保存身份，业务通过同步 `fallback-option` 提供未出现在当前候选项中的名称；组件不发起反显请求。原子项的 value 支持字符串、有限数字和布尔值，保留类型；对象值不支持。普通文本中的 `@[` 和反斜线会转义；`atomic` 默认关闭，现有普通文本不会自动解析为实体。

例如字符串 ID `shuai.meng` 保存为 `@[shuai.meng]`；数字 `0` 保存为 `@[!n:0]`，与字符串 `@[0]` 区分。非 `@` 前缀也会编码，例如 `##` 提及 `topic` 保存为 `@[%23%23|topic]`。展示依次使用当前 `options`、`fallback-option`、组件内已选项缓存，最后显示原值。缓存由当前组件实例维护，编辑态与阅读态共用，移除提及后清除；初始化时尚未取得名称的数据仍需业务通过候选或 fallback 提供。业务负责请求和持久化数据。

本地候选同时匹配 `value` 和 `label`，大小写不敏感。例如输入 `@xiaoming` 或 `@小明` 都能找到同一候选；选择后显示 `@小明`，模型保存 `@[xiaoming]`。原子模式下没有候选时，如果 `fallback-option` 对输入的 ID 返回对象，按回车也可以创建提及；未确认的普通文字不会自动转换。远程候选由业务根据输入查询，组件不会对返回结果重复执行本地过滤；请求期间输入框和候选下拉均显示加载状态，过期结果不会覆盖最新结果。

```demo
../example/demos/atomic-mention.vue
```

确认提及后会自动添加空格；后面已有空白字符时不会重复添加。空格会保存在 value 中。提及文字使用主色文字色，不显示背景。

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

```demo
../example/demos/appearance-lab.vue
```

## 数据与选项

### 候选筛选与异步搜索

本地传入数组时，输入 `@小` 或 `@xiaoming` 会按姓名或账号筛选。异步示例把关键词交给业务函数查询，请求期间下拉显示 loading；快速将 `@xi` 改为 `@lisi`，只显示最新关键词的结果。示例使用模拟数据，实际接口可将 `signal` 传给 `fetch`。

```demo
../example/demos/search-options.vue
```

禁用或只读时暂停请求。请求失败时，`load-error` 返回原始错误；过期请求不会覆盖新结果。编辑器关闭时也可用 `refresh()` 重试当前查询。

### 异步搜索与阅读态反显

输入 `@xiaoming` 并选择小明，再搜索 `@lisi`。切换阅读态后，已选人员的姓名仍然可见；再次切回编辑态，模型中的 ID 保持不变。示例用模拟请求提供候选，并用 `fallback-option` 反显初始化的 ID。

```demo
../example/demos/async-read-pretty.vue
```

### 保存后异步反显

示例在内存中模拟保存模型，重新挂载组件后异步获取姓名。加载期间显示 ID，数据返回后通过同步 `fallback-option` 反显姓名，保存值不变。实际业务需要自行保存模型并根据 ID 请求展示数据。

```demo
../example/demos/async-fallback-restore.vue
```

## 自定义与插槽

### 自定义触发字符

指定 `prefix` 来自定义触发字符。默认为 `@`，可以自定义为任意字符。

```demo
../example/demos/prefix.vue
```

## 生命周期与边界

### 镜像重定位生命周期

```demo
../example/demos/mirror-lifecycle.vue
```

停用或卸载 Mention 后，保留的输入、弹层事件及 focus / blur 调用不再生效；重新激活后会重新测量输入位置。禁用时不接受输入或 focus，活动实例仍允许调用 blur。

## 加载与等待

### 受控加载

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `loading` | 业务显式控制的加载状态 | `boolean` | `false` |


通过 loading 显式展示等待；普通事件返回值不参与加载。before-* 守卫按其契约管理内部等待状态。

```demo
../example/demos/loading.vue
```

## API

### Mention Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value (v-model) | 受控文本；null 显示为空 | string \| null | undefined |
| atomic | 启用编码存储和整体编辑的提及项 | boolean | false |
| fallback-option | 同步返回未匹配 ID 的展示选项 | `(value: string \| number \| boolean) => SelectOptionData \| null \| undefined` | undefined |
| default-value | 非受控初始文本 | string | '' |
| options | 候选数组或显式加载函数，支持嵌套分组。分组标题不可选，禁用项无法提交；没有可用项时菜单关闭。 | readonly (string \| number \| SelectOptionData \| SelectOptionGroup)[] \| ((query: string, context: { signal: AbortSignal }) => Array \| `Promise<Array>`) | undefined |
| min-search-length | 开始搜索所需的最少字符数 | number | 0 |
| search-delay | 远程搜索防抖时间（毫秒） | number | 0 |
| auto-commit-single | 自动提交唯一可选结果 | boolean | false |
| prefix | 触发前缀；支持多字符和多个前缀。选择后只替换光标前匹配的前缀和关键词，保留光标后的文本。 | string \| string[] | '@' |
| split | 提及前后的分隔符 | string | ' ' |
| type | 输入形态。input 使用 combobox，textarea 保留多行 textbox。两者通过 aria-autocomplete、aria-controls 和 aria-activedescendant 关联候选列表与活动项。关闭列表或进入只读态会解除活动关联，方向键移动候选时焦点保留在输入框。 | input \| textarea | input |
| placeholder | 提示文字 | string | undefined |
| size | 尺寸；未设置时继承 FormItem / Form | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| variant | 外观变体；未设置时继承 InputGroup，缺省为 `'outline'` | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| disabled | 未设置时继承 Form，显式 false 覆盖 | boolean | undefined |
| status | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus` | undefined |
| error | 是否为错误状态；未设置时继承 FormItem | boolean | false |
| readonly | 未设置时继承 Form，显式 false 覆盖 | boolean | undefined |
| clearable | 允许清空文本或编辑草稿 | boolean | false |
| loading | 手动等待反馈，不隐式禁用文本编辑。与候选请求的加载状态合并，等待期间输入框设置 aria-busy，仍可编辑。 | boolean | false |
| edit-mode | 编辑模式，继承 FormItem 和 Form。延迟编辑时 Enter 或 F2 打开编辑器；确认提交，Escape 或取消丢弃草稿。 | `'direct' \| 'popup'` | `'direct'` |
| read-pretty | 独立阅读状态，显式 false 覆盖父级 | `boolean` | `false` |
| empty-value | 清空输出；显式 null 原样提交 | `string \| null \| (() => string \| null)` | `''` |
| empty-values | 空值识别策略，字段优先于 FormItem 和 Form。[空值规则](/zh-CN/guide/empty-values/) | `readonly unknown[]` | `-` |
| empty-text | 阅读空文案，显式空字符串有效 | `string` | `'-'` |
| before-commit | 延迟编辑保存前守卫；返回布尔值、Promise 或通过 done 完成 | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |
| open | 受控编辑层开关，不是内部原生输入焦点 | `boolean` | `-` |
| default-open | 非受控编辑层初始开关 | `boolean` | `false` |
| popup-container | 编辑层挂载容器 | `string \| HTMLElement \| false` | `-` |

### Mention Events

| 事件 | 说明与参数 |
| --- | --- |
| update:modelValue | value: string \| null |
| change | value: string \| null；不附带原生 Event |
| search | query: string, prefix: string。监听器返回 Promise 不会触发加载状态。 |
| select | value: SelectOptionValue \| undefined；来自实际叶子候选 |
| clear | event: Event |
| focus / blur | event: FocusEvent |
| load-error | error: unknown；保留加载源原始错误 |
| update:open / open-change | open: boolean；仅字段编辑层 |

options 是显式数据加载入口；search、change、select 和 load-error 都是通知，不采集监听器返回的 Promise。直接输入按 update:modelValue / change 通知，选择按 select / update:modelValue / change 通知；延迟编辑中先修改草稿，确认后才提交最终模型。

### Mention Methods

| 方法 | 说明 | 返回值 |
| --- | --- | --- |
| focus | 聚焦当前目标；延迟模式按字段编辑协议打开 | void |
| blur | 失焦当前目标，不打开编辑器 | void |
| refresh | 重试当前 options 查询，沿用取消与失败协议，不打开编辑器；静态数组不发请求 | `Promise<void>` |

公共 focus/blur 从首次挂载即可调用。focus 会打开可编辑的延迟编辑器，等待其就绪后定位；禁用、只读或纯阅读时不因此打开。blur 只失焦当前目标，不重新打开。保存的方法不会绑定旧编辑器，关闭、切换模式、停用或卸载会取消排队调用。

### Mention Slots

| 插槽 | 说明与参数 |
| --- | --- |
| option | 两种输入形态的候选内容；data: SelectOptionInfo，含 key、raw、value、label。支持值为 0 或空字符串的候选。 |
| read | 两种输入形态的阅读内容；value: string \| null, text: string |
| prefix / suffix | 仅 type=input 的输入框前后缀 |
| clear-icon | 两种输入形态的清空节点；clear(event?: Event): void |

clear-icon 替换整个清空节点，自定义节点需要调用 clear，并自行提供可访问的按钮。没有 default 输入替换、empty 或加载错误专用插槽；option 不替换字段输入本体。

## Types

```ts
import { Mention, type MentionProps, type MentionInstance } from '@maple-design/ui-vue'
```

## CSS Variables

Mention 的字号、行高和内边距沿用 Input 或 Textarea，可通过对应输入组件的变量调整。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-mention-token-color` | `var(--mp-sys-color-content-brand)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-mention-token-color: var(--mp-sys-color-content-brand);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
