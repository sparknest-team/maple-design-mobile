# DateRange 日期范围

选择开始和结束日期。

## 基础示例

### 日期范围

```demo
../example/demos/basic-usage.vue
```

### 日期时间范围

只显示时、分时，设置 `:time-fields="['hour', 'minute']"`。要让输入框和保存的字符串也只显示到分钟，同时设置 `format` 和 `value-format`。

```demo
../example/demos/date-time.vue
```

### 使用格式化的值

`format` 决定显示，`value-format` 决定提交值。下面直接得到 `"2026-09-10"`、`"2026-09"` 或 `["09-10", "10-10"]`，无需将 Date 再转换。日期范围使用数组。`MM-DD` 没有年份，解析时使用当前年，不能表示跨年先后或某个明确年份的 2 月 29 日；有跨年、时区或闰年要求时保留 `YYYY-MM-DD`，在业务提交时单独映射月日。默认仍是 page，未指定 timeZone 使用浏览器本地时区。

用 value-format 选择保存格式。年份、月份、日期分别默认保存为 YYYY、YYYY-MM、YYYY-MM-DD。

```demo
../example/demos/string-values.vue
```

### 月份范围

```demo
../example/demos/month-range.vue
```

### 年份范围

```demo
../example/demos/year-range.vue
```

### 季度范围

默认在同一面板依次选起止季度，箭头按年翻页。设置 `range-grouping="endpoint"` 可只改选中的一端。

```demo
../example/demos/quarter-range.vue
```

### 周范围

```demo
../example/demos/week-range.vue
```

## 范围分组与规则

### 日期时间范围分组

`part` 模式下，底部按钮显示开始和结束时间。`endpoint` 模式下，点击顶部日期切换起止端，底部按钮随之显示该端的时间。点击时间可打开滚轮。按钮随即显示起止日期或当前端的日期，点击即可返回日历。

```demo
../example/demos/datetime-grouping.vue
```

### 范围分组

默认值为 `part`。日历视图在 `endpoint` 模式下显示起止切换栏，双组时间滚轮上方展示起止时间，操作滚轮可选择当前端。

起止相隔较远，或经常只改一端时，适合用 `endpoint`。例如给年度合同续期，点「结束」即可修改到期日，保留原生效日。选择周末这样的短区间，用默认的 `part` 依次点两天即可。

`endpoint` 每次编辑选中的一端。`part` 在同一日历依次选择起止日期。带时间时，点底部时钟可编辑两端的时间。

默认按日期和时间分组时，反向选择日期只交换日期，各端保留自己的时刻；同一天选反时刻会交换时刻。按起止端编辑时，结束早于开始会禁用确认，修正后即可提交。

```demo
../example/demos/range-grouping.vue
```

### 边界和端点禁用

移动端可单独调整结束端；确认后才回写范围模型，取消会丢弃草稿。示例仅允许九月，且结束端不能选周日。

分别选择起点和终点可检查范围限制。

调整 min 或 max 会立即改变可选范围，已选日期由绑定值决定。

```demo
../example/demos/boundaries.vue
```

## 外观与日期展示

### 外观组合

适用于预订或查询的起止日期。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

```demo
../example/demos/appearance-lab.vue
```

### 自定义分隔符

```demo
../example/demos/separator.vue
```

### 介绍

日期范围选择**面板**，可单独嵌入页面使用。

在 `endpoint` 模式下，顶部摘要左右展示起点和终点，使用统一浅色容器和选中色区分，不显示起止提示文字和箭头。点击摘要切换当前编辑端点并高亮，已有日期会定位到对应月份；未选端点保留当前视口。

- 默认 `calendarPicker`（`calendar` 同样适用）：日历采用单选状态，只高亮当前端点，不显示范围连线；启用 `show-time` 后，右侧同时显示每半小时一项的快捷时间 Picker。
- `presentation="picker"`：显示当前端点的日期列，年/月/日分别使用 1/2/3 列。
- 启用时间后，右下角的时钟按钮打开当前端点的详细时/分/秒滚轮，图标变为日历后可切回日期。
- 详细时间不含秒时 2 列，含秒时 3 列，列名保持统一。切换端点保留当前视图和另一端的值，切换视图不会自动取整时间或提交值。
- 纯日期范围不显示快捷时间和视图切换按钮。

表单字段：[`DateRange`](/zh-CN/components/date-range/)。单日期面板：[`DatePicker`](/zh-CN/components/date/#datepicker)。

## 值模型与输入

### 手输与面板选择

手动输入按 format 解析，按 value-format 保存。函数形式的 format 只负责展示。

```demo
../example/demos/text-entry.vue
```

独立 `DateRangePicker` 开启 `show-time` 后，点闪电按钮可展开「最近 7 天」等快捷范围。选择预设会暂存起止两端，确认后提交。传入 `shortcuts` 会替换内置预设。起止模式下，日历右侧的半小时时间列表只修改当前端点的时刻。

“此刻”仅选择草稿，默认仍需确认，设置 `:show-now-button="false"` 可隐藏。

## 内容与展示

### 跨月、夏令时与端点锁定

```demo
../example/demos/zoned-range.vue
```

### 基本使用

在 `endpoint` 模式下，面板顶部保留开始／结束日期摘要，可点击摘要切换编辑端点；下方摘要显示当前编辑端点的日期和时间。每次打开面板默认编辑开始端并定位到摘要中的开始日期；开始端锁定而结束端可编辑时自动选择结束端。超出日期边界时定位到边界，显式受控 picker-value 仍由调用方管理。起止输入之间的焦点移动不触发整个字段的 blur。

`endpoint` 模式下顶部起止摘要保持可见，当前端点高亮，锁定端禁用。右下角的时钟按钮切换到详细时间 Picker，日历按钮切回日期面板；切换不提交，取消恢复已提交值。空表单未选择时显示“选择开始 / 选择结束”；只选一端保留草稿，两端完整且顺序合法后才可确认。

### 日历模式

字段也支持 Picker 滚轮模式：通过 `panel-type="calendar | picker"` 切换内容，下例可切换并开启日期时间范围。`edit-mode` 用于选择字段容器。日历模式未选择的起止摘要显示“选择开始 / 选择结束”；确认要求两端完整且合法。

字段用 panel-type 选择日历或滚轮，独立面板用 presentation。

```demo
../example/demos/calendar-mode.vue
```

Picker 滚轮打开时会为缺失的端点建立候选草稿，摘要同步显示候选日期，不需要先滚动才能确认。空范围的起止默认取同一合法日期／时刻；只缺一端时优先沿用另一端，并遵守 min/max、禁用和端点锁定规则。没有合法候选时保持空值并禁用确认。初始化不会触发 select、change 或写回 v-model，确认才保存，取消丢弃候选。切换回日历保留当前草稿。

字段的 `edit-mode` 控制 `direct` / `popup` 等展示容器；`panel-type` 控制 `calendar` / `picker` 内容。独立 `DateRangePicker` 没有字段编辑容器，内容模式使用 `presentation`。

### 选择类型

```demo
../example/demos/type.vue
```

### 搭配 FormItem

```demo
../example/demos/with-form-item.vue
```

## 交互与字段配置

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于预订或查询的起止日期。调整只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

```demo
../example/demos/state-lab.vue
```

### 受控关闭被拒绝

父级拒绝关闭时，面板会保留展开；同一选择重复确认不会再次提交或请求关闭，修改日期后则可以开启新的确认事务。打开后可点击面板顶部摘要切换编辑端点；等值的受控数组重新渲染不会清掉草稿。

弹窗中先修改草稿，确认后更新 v-model，取消会保留原值。可用 before-commit 校验本次保存。

```demo
../example/demos/rejected-close.vue
```

### 字段视口与快捷项事件

字段和独立 Picker 都可直接传入非空 `shortcuts`。点击操作区的闪电按钮展开快捷范围，选择后点击确认提交。

在字段上监听 `update:picker-value` 并回写 `picker-value`，即可控制日历显示的月份。翻页只更新视口。

| 事件                  | 说明               | 参数                              |
| --------------------- | ------------------ | --------------------------------- |
| `update:picker-value` | 请求日历视口更新   | value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined              |
| `picker-value-change` | 视口请求及展示通知 | value, date(s), formatted text(s) |
| `select-shortcut`     | 接受的原快捷项对象 | shortcut: DateShortcut            |

点击日历箭头即可翻月。选择快捷项后，点击确定提交。

修改每周起始日会重新排列日历，保留当前选中值。

```demo
../example/demos/field-panel-tools.vue
```

### 范围面板的交互规则

移动端日历保留单月视图，翻月不修改选中范围；可从一个月选择起点，翻到另一个月选择终点。只有一个端点或起止倒置的草稿不能确认；完整且顺序合法后才可确认。取消恢复先前已提交值，锁定端点不能被改写。

### 字段与嵌入式面板

字段负责输入与浮层，纯面板直接嵌入页面。day-start-of-week 统一为数字 0～6，0 为周日；范围日历也支持动态更新。嵌套 Options 只配置展示，不覆盖顶层值、格式、边界或禁用规则。

本例通过 `actions` 插槽调用 `confirm`，并把 `disabled` 绑定到提交按钮。选择草稿不更新“已提交”，确认后才写回；动态收紧边界不会清除已有模型，但不合法草稿不能提交，重新选择合法起止日期后可再次提交。

“禁用20日结束”动态改变 `disabled-date` 回调：先选10~20草稿，再启用禁用，提交不可用且已提交值不变；解除禁用只恢复确认资格，不自动提交。禁用只作用于结束端，不应误禁起点20日。

日期标题、星期和操作按钮跟随当前实例的语言配置。需要为一部分页面切换语言时，用 LocaleProvider 包住这部分组件。

```demo
../example/demos/entry-boundary.vue
```

### 快捷选项与日历视口

DateRangePicker 同样支持 shortcuts、preview-shortcut、picker-value/default-picker-value。范围视口包含两个日期，锁定端点不能被快捷项改变；预览不提交。事件为 update:picker-value、picker-value-change(value, dates, texts)、select-shortcut(shortcut)。详见 [Date 日期](/zh-CN/components/date/#快捷选项与日历视口) 的快捷选项示例；DateRange 字段直接接收这些属性并发出相应事件。

### 当前端点选择

show-current 仅控制高亮。范围默认提供“此刻”，通过顶层 `show-now-button` 控制，只修改当前编辑端点；起止倒置时显示红色提示并禁用确认，违反日期／时间禁用规则时禁用“此刻”。详见 Date 的当前日期与范围策略示例。

高亮统一由顶层 show-current 控制，嵌套 date-picker-props 不接受 showCurrent/showNowButton，避免无效或相互覆盖的设置。

### 透传配置边界与优先级

建议使用 `DateRangePopupOptions` 声明 popup-props，边界与 DatePopupOptions 一致。仅用于 inline 锚定弹层；范围值、规则、open/defaultOpen、禁用及通知归 DateRange 管理。popup-container 顶层优先、嵌套回退，popupClass 合并内部类；trigger、closeOnClickReference、preventFocus、popupOffset 由展示层固定，Maple 还固定 unmountOnClose=true。新类型不开放这些固定项，附加平移使用 popupTranslate。已有运行时字段/监听过滤和旧配置可用能力保持。

建议使用本页列出的专用配置类型；展开状态、模型和事件由组件管理，不能通过嵌套配置接管。

```ts
import type { DateRangePopupOptions } from '@maple-design/ui-vue'
```

```demo
../example/demos/passthrough-options.vue
```

### 复制与编辑

通过 open-trigger-target 独立控制打开区域；icon 模式下点击、聚焦和输入不会自动展开。input-editable / filterable 仍负责是否可编辑或搜索。右侧按钮、显式键盘展开和受控 open 可打开面板。

```demo
../example/demos/open-trigger-target.vue
```

### 编辑草稿中的清空

点击清空先改变草稿，确认后才提交 empty-value；取消后恢复原范围。

```demo
../example/demos/reference-clear.vue
```

## DateRangePicker

### 基本使用

需要在页面内常驻日历时，直接使用独立面板。

```demo
../example/demos/picker-basic.vue
```

### 端点锁定

双锁不拦截父级主动更新模型，但日期与确认保持禁用；外部更新后解锁起点，只恢复起点编辑，不自动提交。此时选择16并确认保留新终点22，不恢复旧终点15。

点击“外部改为18~~22”直接更新父模型：未确认的旧草稿随之同步，锁定端以新模型为基准；外部更新不增加选择或确认次数。之后选择24并确认，只提交18~~24，不恢复旧起点。

先编辑草稿再锁定该端，不代表授权草稿覆盖已提交端点：只要锁定端草稿与模型不同，确认保持不可用。解除锁定保留草稿并恢复确认，但本身不提交，仍需显式确认。

锁定端点始终保持原值。修改另一端导致起止倒置时，保留草稿并提示错误，禁止确认；修正后可正常确认。

本例显式设置 disable-confirm=false。仅一端锁定时，单次日期选择只编辑未锁端，不重新开始两次点击选范围；双锁时日期候选同步禁用语义，确认不可用。解除锁定恢复编辑，本身不提交。

使用 disabled=[起点锁定, 终点锁定] 保留已提交端点，只修改另一端草稿；确认后才回写模型。切换锁定本身不提交，两端都锁定时不能选择。此独立面板不提供弹层取消链。

```demo
../example/demos/endpoint-lock.vue
```

### 独立面板窄屏与组合布局

范围值始终保持 `[开始, 结束]`，切换阅读方向不会交换端点或提交草稿。日历范围连接线与边界圆角跟随阅读方向；分页网格的左右键按视觉方向移动焦点，上下键保持日期行序。Maple 的端点编辑和连续范围高亮是不同展示路径。弹层继承字段来源方向。

面板随容器宽度收缩；可通过闪电按钮选择快捷项，也可切换时间形式，检查导航、时间与确认操作。

```demo
../../date/example/demos/responsive-panels.vue
```

direct 日期字段默认使用日历面板，也可通过 `panel-type="picker"` 使用滚轮；单日期与范围日历的基准宽度均为 265px。带时间的范围面板通过底部的时钟或日历按钮切换内容，起止时间共用 4 列或 6 列滚轮。字段通过 `panel-type`、独立日期面板通过 `presentation` 切换日历与滚轮。

独立 DatePicker / DateRangePicker 与 inline 共用面板尺寸：单个日历基准宽度为 265px，带时间时宽屏左右布局、窄屏换行。独立面板保留自身的确认按钮和 actions 插槽，不继承 Form 的 presentation。

`read-pretty` 为独立布尔属性，与 `readonly`、`disabled` 同级；字段 > FormItem > Form 继承，显式 `false` 覆盖父级。默认 `false`。纯阅读不显示编辑器。

日期范围与日期时间范围的“此刻”仅更新当前端的草稿，不交换起止值。即使开启 `disable-confirm`，点击此刻后继续调整也仍需确认；取消会丢弃草稿。独立面板、inline 和弹层行为一致，起止倒置时显示红字提示并禁用确认。

### 只读

```demo
../example/demos/picker-readonly.vue
```

### 日历模式

独立面板通过 `presentation="calendar | picker"` 切换日历与滚轮，下例还可开启日期时间范围。切换内容模式保留当前选择；日期与日期时间各自保留选择。

```demo
../example/demos/picker-calendar.vue
```

### 日期时间范围

设置 `range-grouping="endpoint"` 可在面板顶部切换起止。切换到「按日期和时间」后，在同一张日历先点开始日期，再点结束日期；切换到时间页可分别调整两端的时间。

```demo
../example/demos/picker-date-time.vue
```

### 年 / 月范围

```demo
../example/demos/picker-type.vue
```

## API

### DateRangePicker Props

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `abbreviation` | 月份网格使用缩写，false 使用完整月份名 | `boolean` | `true` |
| `date-fields` | 按数组顺序显示日期滚轮列，例如 `['month', 'day']` 显示月、日。 | `readonly DatePickerField[]`<br>`DatePickerField: 'month' \| 'year' \| 'day'` | 由 `type` 决定 |
| `date-picker-props` | 范围内部日历展示白名单，不覆盖根所有权 | `DateRangeCalendarOptions` | `{}` |
| `day-start-of-week` | 每周第一天，仅日历展示，整数 0～6 | `DateWeekStart` | `0` |
| `default-picker-value` | 初始日历视口，仅初始化读取；优先已选值，再用当前日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-value` | 非受控初始值，仅创建时读取 | `(DateValue \| undefined)[]` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `true` |
| `disabled` | 禁用整体或分别锁定起止；字段未设时继承 FormItem/Form | `boolean \| boolean[]` | `false` |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `elevation` | 面板阴影等级，false 关闭 | `boolean \| number` | `false` |
| `empty-value` | 清空后写入的值，可用函数返回。省略时写入 `[]` | `(DateValue \| undefined)[] \| null \| (() => (DateValue \| undefined)[] \| null \| undefined)` | `undefined` |
| `format` | 显示与手输格式；函数只展示，无反向手输解析 | `string \| ((date: Date) => string)` | 按精度/时间配置 |
| `interactive-mode` | Maple 日历视口模式；不是字段编辑模式 | `page \| scroll \| line` | `page` |
| `max` | 包含上界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `min` | 包含下界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `(DateValue \| undefined)[] \| null` | `undefined` |
| `picker-props` | Maple 日期/时间滚轮展示配置，不接管根模型与规则 | `DateWheelOptions` | `{}` |
| `picker-value` | 受控日历视口，不是选中值；范围视口含两个日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `presentation` | Maple 独立面板展示方式 | `calendar \| picker \| calendarPicker` | `calendarPicker` |
| `preview-shortcut` | 悬停/聚焦快捷项时预览，不提交 | `boolean` | `true` |
| `readonly` | 只读面板，不改变候选或提交 | `boolean` | `false` |
| `shortcuts` | 快捷项；值或按需执行的同步值工厂，可含 format/disabled | `DateShortcut[]` | `[]` |
| `show-current` | 仅高亮当前日期，不改变选择或模型 | `boolean` | `true` |
| `show-now-button` | 显示“此刻”，将当前日期或时间暂存到正在编辑的一端 | `boolean` | `true` |
| `show-time` | 启用时刻精度和时间选择，可见精度由格式决定 | `boolean` | `false` |
| `time-fields` | 开启 `show-time` 后，按数组顺序显示起止两端的详细时间滚轮列。 | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | 时、分、秒 |
| `time-zone` | IANA 时区；无效时区不会回退成有效可选值 | `string` | 系统本地时区 |
| `range-grouping` | 日期和日期时间范围分组。endpoint 按开始和结束分别编辑日期与时间。part 在同一日历依次选起止日期，在同一时间面板编辑两端。默认使用 `part`，日历视图在 `endpoint` 模式下显示起止切换栏，双组时间滚轮上方展示起止时间，操作滚轮可选择当前端。 | `endpoint \| part` | `part` |
| `exchange-time` | 反选时交换日期；true 同时交换时刻，false 保留端点时刻 | `boolean` | 分组日历默认只交换日期 |
| `type` | 日期精度 | `date \| month \| year \| week \| quarter` | `date` |
| `use-virtual-scroll` | Maple scroll 视口使用虚拟渲染 | `boolean` | `true` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |

### DateRangePicker Events

| 事件 | 触发时机 | 监听器参数 |
| --- | --- | --- |
| `update:modelValue` | 提交值时请求同步 v-model。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | 提交值发生变化。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `select` | 用户选择候选值，更新草稿。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `confirm` | 用户确认有效选择。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `update:pickerValue` | 导航时请求更新可见日期。 | `value: (Date \| string \| number)[]` |
| `picker-value-change` | 日历视口发生变化。 | `value: (Date \| string \| number)[], dates: (Date \| undefined)[], texts: string[]` |
| `select-shortcut` | 快捷项被成功选用，传入原配置项。 | `shortcut: NonNullable<DateRangePickerProps['shortcuts']>[number]` |

监听器按顺序接收独立参数。`value` 由 `value-format` 决定，`dates` 是解析后的日期，`texts` 是按 `format` 得到的显示文本。范围数组按起点、终点排列。

### DateRangePicker Slots

| 名称      | 说明           | 参数 |
| --------- | -------------- | ---- |
| `actions` | 替换面板底部按钮。确认按钮绑定 `disabled` 并调用 `confirm()`；“此刻”按钮绑定 `nowDisabled` 并调用 `selectNow()`。 | `{ confirm, disabled, selectNow, nowDisabled }` |
| `extra` | 在面板和底部按钮之间添加内容 | — |

### DateRange Props

使用 `:placeholder="['开始', '结束']"` 分别设置两端的占位文本。

当 FormItem 的 `for` 明确指向其中一个输入时，未单独命名的起止输入会使用表单标签和本地化的起止名称；字段上的显式无障碍名称优先。旧自定义语言包可提供 `fieldPresentation.rangeStart` 和 `fieldPresentation.rangeEnd`；缺少时回退原日期或时间起止文案。

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `before-commit` | 显式字段保存守卫，使用 payload、done、context | `BeforeFieldCommit` | `undefined` |
| `clearable` | 允许清除；不会绕过禁用、只读或等待状态 | `boolean` | `true` |
| `date-fields` | 按数组顺序显示日期滚轮列，例如 `['month', 'day']` 显示月、日。 | `readonly DatePickerField[]`<br>`DatePickerField: 'month' \| 'year' \| 'day'` | 由 `type` 决定 |
| `date-picker-props` | 范围内部日历展示白名单，不覆盖根所有权 | `DateRangeCalendarOptions` | `{}` |
| `shortcuts` | 快捷项；值或按需执行的同步值工厂，可含 format/disabled | `DateShortcut[]` | `[]` |
| `preview-shortcut` | 悬停/聚焦快捷项时预览，不提交 | `boolean` | `true` |
| `picker-value` | 受控日历视口，不是选中值；范围视口含两个日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-picker-value` | 初始日历视口，仅初始化读取；优先已选值，再用当前日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `day-start-of-week` | 每周第一天，仅日历展示，整数 0～6 | `DateWeekStart` | `0` |
| `abbreviation` | 月份网格使用缩写，false 使用完整月份名 | `boolean` | `true` |
| `show-current` | 仅高亮当前日期，不改变选择或模型 | `boolean` | `true` |
| `elevation` | 面板阴影等级，false 关闭 | `boolean \| number` | `false` |
| `default-open` | 非受控初始开关，仅创建时读取 | `boolean` | `false` |
| `default-value` | 非受控初始值，仅创建时读取 | `(DateValue \| undefined)[]` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `false` |
| `disabled` | 禁用整体或分别锁定起止；字段未设时继承 FormItem/Form | `boolean \| boolean[]` | 继承，最终 false |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `edit-mode` | 字段编辑模式；未设时继承 FormItem/Form | `FieldEditMode`<br>`'direct' \| 'popup'` | 继承，最终 popup |
| `empty-text` | 纯阅读模式的空内容文字 | `string` | 继承，最终 '-' |
| `empty-value` | 清空后写入的值，可用函数返回。省略时写入 `[]` | `(DateValue \| undefined)[] \| null \| (() => (DateValue \| undefined)[] \| null \| undefined)` | `undefined` |
| `empty-values` | 空值识别列表，覆盖而不合并。[空值规则](/zh-CN/guide/empty-values/) | `readonly unknown[]` | 继承/组件族默认 |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus` | `undefined` |
| `format` | 显示与手输格式；函数只展示，无反向手输解析 | `string \| ((date: Date) => string)` | 按精度/时间配置 |
| `hint` | 浮动占位提示；存在 Form 外置标签时不浮动 | `boolean` | `false` |
| `input-editable` | 允许手输；不影响面板选择入口 | `boolean` | `true` |
| `interactive-mode` | Maple 日历视口模式；不是字段编辑模式 | `page \| scroll \| line` | `page` |
| `loading` | 手动加载反馈，不从事件返回值推导 | `boolean` | `false` |
| `loading-mode` | 加载指示器样式。default 显示指示器，line 在底部显示进度线。 需要禁止编辑时单独设置。 | `default \| line` | default |
| `max` | 包含上界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `min` | 包含下界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `(DateValue \| undefined)[] \| null` | `undefined` |
| `open` | 受控编辑层开关 | `boolean` | `undefined` |
| `open-trigger-target` | 点击整个字段或仅图标打开；不限制键盘打开 | `field \| icon` | field |
| `panel-type` | Maple 字段面板形态，独立于 editMode | `calendar \| picker \| calendarPicker` | `calendar` |
| `picker-props` | Maple 日期/时间滚轮展示配置，不接管根模型与规则 | `DateWheelOptions` | `{}` |
| `placeholder` | 空范围弹出入口显示一条字符串提示；数组分别指定起止，未设时跟随 Locale | `string \| string[]` | `undefined` |
| `popup-container` | 编辑层挂载容器，false 保持原位 | `PopupContainer` | 共享容器缺省 |
| `popup-props` | Trigger 展示配置；运行时过滤根状态、模型、规则和控制监听器 | `Record<string, unknown>` | `{}` |
| `read-pretty` | 纯阅读展示，不渲染编辑器；独立于 readonly | `boolean` | 继承，最终 false |
| `readonly` | 只读；字段可聚焦复制，不改值或展开编辑 | `boolean` | 继承，最终 false |
| `separator` | 内容拼接或起止显示的分隔文字，允许空串 | `string` | ` ~ ` |
| `show-now-button` | 显示“此刻”，将当前日期或时间暂存到正在编辑的一端 | `boolean` | `true` |
| `show-time` | 启用时刻精度和时间选择，可见精度由格式决定 | `boolean` | `false` |
| `size` | 五档尺寸；字段遵循表单继承 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | 继承，最终 md |
| `time-fields` | 开启 `show-time` 后，按数组顺序显示起止两端的详细时间滚轮列。 | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | 时、分、秒 |
| `time-zone` | IANA 时区；无效时区不会回退成有效可选值 | `string` | 系统本地时区 |
| `range-grouping` | 日期和日期时间范围分组。endpoint 按开始和结束分别编辑日期与时间。part 在同一日历依次选起止日期，在同一时间面板编辑两端。默认使用 `part`，日历视图在 `endpoint` 模式下显示起止切换栏，双组时间滚轮上方展示起止时间，操作滚轮可选择当前端。 | `endpoint \| part` | `part` |
| `exchange-time` | 反选时交换日期；true 同时交换时刻，false 保留端点时刻 | `boolean` | 分组日历默认只交换日期 |
| `type` | 日期精度 | `date \| month \| year \| week \| quarter` | `date` |
| `use-virtual-scroll` | Maple scroll 视口使用虚拟渲染 | `boolean` | `true` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |
| `variant` | 字段外观 | `filled \| outline \| standard` | `outline` |

### DateRange Events

| 事件 | 触发时机 | 监听器参数 |
| --- | --- | --- |
| `update:modelValue` | 提交值时请求同步 v-model。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | 提交值发生变化。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `select` | 用户选择候选值，更新草稿。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `update:pickerValue` | 导航时请求更新可见日期。 | `value: (Date \| string \| number)[]` |
| `picker-value-change` | 日历视口发生变化。 | `value: (Date \| string \| number)[], dates: (Date \| undefined)[], texts: string[]` |
| `select-shortcut` | 快捷项被成功选用，传入原配置项。 | `shortcut: NonNullable<DateRangeProps['shortcuts']>[number]` |
| `clear` | 用户执行清空操作。 | 无参数 |
| `click` | 用户点击字段触发区。 | `event: Event` |
| `focus` | 焦点进入字段。 | 无参数 |
| `blur` | 焦点离开字段。 | 无参数 |
| `update:open` | 请求同步打开状态，供 v-model:open 使用。 | `open: boolean` |
| `open-change` | 请求展开或收起。 | `open: boolean` |

监听器按顺序接收独立参数。`value` 由 `value-format` 决定，`dates` 是解析后的日期，`texts` 是按 `format` 得到的显示文本。范围数组按起点、终点排列。清空为 `[]` 时触发 `change([], [], [])`，清空为 `null` 时触发 `change(null, undefined, '')`。

### DateRange Slots

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| `selected` | 自定义已选日期范围的显示内容 | — |
| `separator` | 自定义开始与结束日期之间的分隔符 | — |
| `prefix` | 在日期前添加内容 | — |
| `suffix` | 在日期后添加内容 | — |
| `read` | 自定义纯阅读模式下的显示内容 | `{ value, text }` |
| `suffix-icon` | 自定义直接输入模式的展开图标 | `{ focus, popupOpen }` |
| `clear-icon` | 自定义清空按钮，点击时调用 `clear` | `{ clear }` |
| `extra` | 在面板和底部按钮之间添加内容 | — |

### DateRange Methods

| 方法名  | 说明 | 参数 | 返回值 |
| ------- | ---- | ---- | ------ |
| `focus` | 聚焦指定端点，默认聚焦开始日期。 | `index?: number`（0 开始，1 结束） | `void` |
| `blur`  | 失焦 | `-`  | `-`    |

## Types

```ts
import {
  DateRange,
  DateRangePicker,
  type DateRangeProps,
  type DateRangeInstance,
  type DateRangePickerProps,
  type DateRangePickerInstance,
} from '@maple-design/ui-vue'
```

## CSS Variables

本页列出范围字段和范围面板的专用变量。日历行高、选中颜色和今天标记等共用样式见 [Date 的 CSS 变量](/zh-CN/components/date/#css-variables)。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-date-range-picker-background-color` | `var(--mp-sys-color-surface-overlay)` | `background`, `background-color`, `background-image` |
| `--mp-date-range-picker-border-radius` | `var(--mp-date-picker-border-radius, 4px)` | `border-radius` |
| `--mp-date-range-picker-column-label-color` | `var(--mp-color-text-3)` | `color` |
| `--mp-date-range-picker-column-label-font-size` | `var(--mp-internal-temporal-panel-column-label-font-size)` | `font-size` |
| `--mp-date-range-picker-column-label-height` | `var(--mp-internal-temporal-panel-column-label-height)` | `height` |
| `--mp-date-range-picker-quick-time-width` | `calc(var(--mp-internal-temporal-panel-quick-time-width) - 20px)` | `flex`, `width` |
| `--mp-date-range-picker-summary-active-background-color` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-date-range-picker-summary-background-color` | `var(--mp-internal-temporal-panel-summary-background-color)` | `background` |
| `--mp-date-range-picker-summary-touch-height` | `var(--mp-internal-temporal-panel-touch-height)` | `min-height` |
| `--mp-date-range-picker-value-active-color` | `var(--mp-sys-color-content-brand)` | `background`, `color` |
| `--mp-date-range-picker-value-date-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-date-range-picker-values-font-weight` | `500` | `font-weight` |
| `--mp-date-range-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-date-range-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-date-range-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-date-range-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-date-range-picker-background-color: var(--mp-sys-color-surface-overlay);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
