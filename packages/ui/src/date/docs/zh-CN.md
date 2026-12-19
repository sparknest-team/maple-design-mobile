# Date 日期

选择日期，或开启 show-time 同时选择时刻。

## 基础示例

### 日期

```demo
../example/demos/basic-usage.vue
```

### 日期时间

只显示时、分时，设置 `:time-fields="['hour', 'minute']"`。要让输入框和保存的字符串也只显示到分钟，同时设置 `format` 和 `value-format`。

```demo
../example/demos/date-time.vue
```

### 使用格式化的值

用 value-format 选择保存格式。年份、月份、日期分别默认保存为 YYYY、YYYY-MM、YYYY-MM-DD。

```demo
../example/demos/value-formats.vue
```

### 月份

```demo
../example/demos/month.vue
```

### 年份

```demo
../example/demos/year.vue
```

### 季度

```demo
../example/demos/quarter.vue
```

### 周

```demo
../example/demos/week.vue
```

## 外观与日期展示

### 外观组合

适用于选择单个日期。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

```demo
../example/demos/appearance-lab.vue
```

### 表单控件尺寸对照

切换五档 size 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度。Button 在这里固定使用 outline。DatePicker/TimePicker 是面板，此处使用带输入框的 Date/Time 字段。示例同时展示有值、可清空、标签删除与长标签多选；Select/Cascader 设置 tag-nowrap 时保持同档高度，长标签文字省略、删除图标保留；标签行可横向滚动，清空按钮和箭头固定在外侧。被省略的标签正文支持悬停、键盘聚焦或点按查看完整文字，点外部或按 Esc 关闭，不改变选中值。可清空后恢复选中值重复比较。多行文本和允许换行的多选内容按内容撑高。

```demo
../../field-decorator/example/demos/control-sizes.vue
```

### 介绍

表单日期字段。direct 使用锚定输入框的 popover；edit-mode="popup" / "dialog" 使用统一编辑外壳，关闭丢弃草稿，底部确认后写回模型。

### 选择类型总览

```demo
../example/demos/type.vue
```

### 日期语言的实例隔离

日期组件使用当前库的 Locale/Provider 配置，周起始日由各实例的 `day-start-of-week` 控制，不会修改应用中 Dayjs 的默认语言或基础语言配置。

`value-format` 是稳定英文日期协议（包括月份名称 token），`format` 的显示及手输文本使用界面语言。切换语言不会改写模型，也不会令英文月份名称模型失效。默认数字协议、Date 对象、时间戳不变。中文核心语言与 Maple 内置语言数据已接入；其他日期格式优先使用已注册 Dayjs 语言数据，未加载的语言安全回退英文。

日期标题、星期和操作按钮跟随当前实例的语言配置。需要为一部分页面切换语言时，用 LocaleProvider 包住这部分组件。

```demo
../example/demos/locale-isolation.vue
```

## 时间与选择规则

### 时区、夏令时与三种日历视图

`time-zone="Asia/Shanghai"` 使用 IANA 时区名。`Date`、毫秒时间戳表示真实时刻，切换时区只改变展示；字符串按目标时区的当地时间解释。`min`、`max`、手输、快捷项、事件和禁用规则使用相同协议；事件中的 `Date` 仍是真实时刻。未设置时保持浏览器本地时区行为。夏令时不存在的时间拒绝选择，重复出现的时间取第一次，非法时区禁止提交。

`interactive-mode` 支持 `page`（默认）、`scroll`、`line`。`scroll` 在 `min` / `max` 间展示多月，默认开启 `use-virtual-scroll`，只渲染视口附近月份；未提供边界时使用初始视口前后各一年。`line` 使用独立星期表头和一行日期，复用日历日期按钮的圆形选中态；标题显示本周起止日期，前后按钮按周切换。浏览和翻周不会提交表单；选择、取消、确认仍沿用 Maple 字段草稿机制。

这两个视图支持日精度日期与日期时间，日期时间继续使用原有快捷时间和详细时间滚轮；范围端点摘要、单端点锁定、反序反馈及确认／取消继续由原封装管理。年／月／周精度沿用原有面板。设置 `use-virtual-scroll="false"` 会渲染全部月份，大范围建议保持虚拟滚动。

布局可覆盖 `--mp-date-calendar-scroll-height`、`--mp-date-calendar-month-height`、`--mp-date-calendar-row-height` 和 `--mp-date-calendar-line-height`；月份使用固定六周网格。虚拟滚动要求月份等高，调整行高时同步调整月高度，避免内容溢出。颜色复用日历既有主题 token，支持 Firefly 亮暗主题。

```demo
../example/demos/time-zone-views.vue
```

### 多选

```demo
../example/demos/multiple.vue
```

## 值模型与输入

### 字符串模型：年月日、年月与月日范围

`format` 决定显示，`value-format` 决定提交值。下面直接得到 `"2026-09-10"`、`"2026-09"` 或 `["09-10", "10-10"]`，无需将 Date 再转换。日期范围使用数组。`MM-DD` 没有年份，解析时使用当前年，不能表示跨年先后或某个明确年份的 2 月 29 日；有跨年、时区或闰年要求时保留 `YYYY-MM-DD`，在业务提交时单独映射月日。默认仍是 page，未指定 timeZone 使用浏览器本地时区。

```demo
../example/demos/string-values.vue
```

### 手输与面板选择

手动输入按 format 解析，按 value-format 保存。函数形式的 format 只负责展示。

```demo
../example/demos/text-entry.vue
```

移动日历按钮使用以下本地扩展变量：

| 变量                                     | 默认值                              |
| ---------------------------------------- | ----------------------------------- |
| `--mp-date-input-trigger-padding`        | `0`                                 |
| `--mp-date-input-trigger-outline-width`  | `var(--mp-sys-space-1)`             |
| `--mp-date-input-trigger-outline-color`  | `var(--mp-sys-color-action-primary)` |
| `--mp-date-input-trigger-outline-offset` | `var(--mp-sys-space-1)`             |

## 内容与展示

### 日历模式

字段用 panel-type 选择日历或滚轮，独立面板用 presentation。

```demo
../example/demos/calendar-mode.vue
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

适用于选择单个日期。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

```demo
../example/demos/state-lab.vue
```

### 受控关闭被拒绝

父级可以拒绝 `update:open(false)`，面板继续展开。同一选择重复确认不会再次提交或请求关闭；受控模型回写相同值不重置已确认状态。选择新日期后会开启新事务，可以再次确认。示例显示模型、提交次数和关闭请求次数。

弹窗中先修改草稿，确认后更新 v-model，取消会保留原值。可用 before-commit 校验本次保存。

```demo
../example/demos/rejected-close.vue
```

### 字段视口与快捷项事件

`DateRange` 直接接收面板属性；单值 `Date` 字段通过 `date-picker-props` 配置面板。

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

### 统一字段与提交

Date / DateRange 默认允许手输，可通过 input-editable 关闭；Time 是否手输由 inputEditable 控制。面板编辑草稿，确认才写回，取消或外部关闭不改变值。清除立即提交空值并关闭面板。日期和时间范围分别显示两个输入位置，跨日时间保留“次日”提示。

```demo
../example/demos/field-protocol.vue
```

### 字段与嵌入式面板

字段负责输入与浮层，纯面板直接嵌入页面。day-start-of-week 统一为数字 0～6，0 为周日；范围日历也支持动态更新。嵌套 Options 只配置展示，不覆盖顶层值、格式、边界或禁用规则。

本例纯面板显式设置 `:disable-confirm="false"`：点击日期只修改草稿，“已提交”在确认后更新。切换周起点或移除边界不提交新值；恢复边界不会清除已有模型，超出新边界的草稿不能确认，请重新选择合法日期。

日历面板箭头的可访问名称跟随全局 Locale，局部 LocaleProvider 可以覆盖对应文案，缺少的导航键回退全局语言。日面板为上一月/下一月，月份面板为上一年/下一年，年份列表为上一组/下一组年份；按钮仍遵守日期边界，预览变化不等于提交日期。

```demo
../example/demos/entry-boundary.vue
```

### 透传配置边界与优先级

使用 `DatePopupOptions` 配置 `popup-props`，调整锚定弹层的外观和定位。open/defaultOpen、disabled/readonly、modelValue、值格式、日期规则及通知监听由字段管理，组件会过滤由字段管理的配置和通知监听器。popup-container 顶层明确传入时优先（包括 false），否则回退 popupProps.popupContainer；popupClass 与内部类合并。trigger、closeOnClickReference、preventFocus、popupOffset 由字段展示层固定（偏移当前为 4）；Maple 还固定 unmountOnClose=true。这些固定项由字段管理；Cedar 的 `unmountOnClose` 可通过现有浮层配置设置。可使用 popupTranslate 定制附加平移。其他有效展示字段保持原透传。

建议使用本页列出的专用配置类型；展开状态、模型和事件由组件管理，不能通过嵌套配置接管。

```ts
import type { DatePopupOptions } from '@maple-design/ui-vue'
```

```demo
../example/demos/passthrough-options.vue
```

夏令时跳过的整小时或半小时会从时间候选中排除，仍然存在的分钟保持可选。新的当地时间选择遇到重复小时默认取第一次；已有 Date／时间戳即使位于第二次重复小时，切换时区展示、无修改确认以及编辑另一个范围端点都保留原始时刻和未显示的毫秒。字符串不携带重复小时的发生次数，如需保留明确时刻应使用 Date 或 timestamp。

### 复制与编辑

通过 open-trigger-target 独立控制打开区域；icon 模式下点击、聚焦和输入不会自动展开。input-editable / filterable 仍负责是否可编辑或搜索。右侧按钮、显式键盘展开和受控 open 可打开面板。

popup-container 指定编辑层的挂载位置。

展开时，原生 combobox 通过 `aria-controls` 关联当前实例的命名弹层；关闭后同步更新状态并移除关联。`aria-label`、`aria-describedby` 可传递给原生控件。自定义 selected/触发插槽需自行保留可访问名称、键盘操作和状态关联。

```demo
../example/demos/open-trigger-target.vue
```

## 布局与排列

### 面板操作

单值面板不显示顶部摘要；范围摘要保留浅灰底槽和白色当前项，点击起止摘要切换编辑对象。

点击日历中间带下拉图标的年月标题，依次进入月份、年份选择；通过底部日历按钮返回日期面板。年月标题和底部按钮支持键盘操作，切换视图不会提交值。


单日期、单日期时间面板在独立面板、字段浮层和弹层中均不显示顶部摘要；日期时间的当前日期、时间和时钟／日历切换保留在底部。范围组件仍通过顶部摘要切换起止端。

## DatePicker

### 基本使用

在页面中直接使用面板，自定义 actions 插槽即可替换底部操作区。

日期选择**面板**，可单独嵌入页面使用。本页聚合 DatePicker 示例，没有独立的 date-picker 文档路由。日期范围面板请参阅 [`DateRangePicker`](/zh-CN/components/date-range/#daterangepicker) 所在的范围文档；表单字段请使用 [`Date`](/zh-CN/components/date/) / [`DateRange`](/zh-CN/components/date-range/)。

```demo
../example/demos/picker-basic.vue
```

### 月份标签

`DateRange` 直接接收面板属性；单值 `Date` 字段通过 `date-picker-props` 配置面板。

`abbreviation`（boolean，默认 `true`）控制日历月份网格的缩写；`false` 使用当前 Locale 的完整月份名。运行时修改立即生效，不改变值，也不触发选择事件。此开关不影响星期标签、标题、滚轮列或值格式。范围日历以顶层选项为准，嵌套日历参数不能覆盖。

```demo
../example/demos/month-labels.vue
```

### 内嵌时间与滚轮展示

`picker-props` 使用 `DateWheelOptions`：`optionHeight`、`optionCount`、`class`、`style`，对单值/范围的日期和时间滚轮生效。不能覆盖内部生成的列、模型、工具条、字段映射或弹层状态。打开时间入口后明确展示时钟。

```demo
../example/demos/time-presentation.vue
```

### 独立面板窄屏与组合布局

组件继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部方向覆盖。日历日期、月份、年份按阅读顺序排列，前后翻页图形随方向调整，日期值与起止顺序保持原义。分页网格中左右键按视觉方向移动焦点，上下键移动一行，Home/End 移至当前行首尾并跳过禁用项；焦点移动不提交，Enter/Space 沿用选值行为，边界停留在当前显示网格。弹层继承字段来源方向。

面板随容器宽度收缩；可通过闪电按钮选择快捷项，也可切换时间形式，检查导航、时间与确认操作。

```demo
../example/demos/responsive-panels.vue
```

### 快捷选项与日历视口

点击日历箭头即可翻月。选择快捷项后，点击确定提交。

```demo
../example/demos/panel-tools.vue
```

Maple 导出 `DateShortcut`。快捷项包含 `label`、`value`（值或按需执行的函数）、可选 `format`（快捷值的输入格式）与 `disabled`；输出使用面板的 `value-format`。悬停或聚焦只预览，不提交；点击走普通日期选择的校验与确认流程。设置 `preview-shortcut=false` 仅关闭预览。传入非空 `shortcuts` 后，点击操作区的闪电按钮即可打开快捷面板。

`picker-value` 管理日历视口，不是选中值；`default-picker-value` 仅初始化读取。范围视口为两个日期。导航发出 `update:picker-value` 和 `picker-value-change(value, dates, texts)`，不触发 `change` 或 `select`；受控更新不被接纳时保留原视口。`select-shortcut(shortcut)` 仅在快捷项通过校验并被接受后触发。移动端滚轮展示不提供日历月份导航。字段通过 `date-picker-props` 配置这些选项，转发上述三个事件。

### 当前日期与范围策略

```demo
../example/demos/current-range.vue
```

| 属性              | 说明                                     | 默认值 |
| ----------------- | ---------------------------------------- | ------ |
| `show-current`    | 日历中高亮当前日/月/年，不产生选择或提交 | true   |
| `show-now-button` | 显示此刻按钮；多选不显示，范围更新当前端 | true   |

“此刻”按面板 type、时间精度与 value-format 生成候选，遵守 disabled/readonly、min/max、日期和时间禁用规则。点击只更新草稿，即使开启 disable-confirm，后续调整也需确认才提交；取消会丢弃草稿。日期、日期时间及其范围的独立面板与弹层行为一致，范围仅更新当前端，不交换。挂载或改变高亮均不写模型。

actions 插槽提供 `{ confirm, disabled, selectNow, nowDisabled }`。自定义按钮应调用这两个受保护动作，不应直接写模型。

日期范围与日期时间范围始终只修改当前端：手动选择和“此刻”均不交换起止值。起止倒置时保留草稿，在底部显示红色提示并禁用确认；修正后提示消失，仍需显式确认。取消弹层会恢复已确认值。日期边界、禁用日期／时间和锁定端点限制仍生效。时间范围组件保留“次日”逻辑。

### 日历模式

独立面板和字段弹层默认使用日历；单值面板不显示顶部摘要。带时间时，日历右侧显示每半小时一项的快捷时间 Picker，底部显示当前日期、时间和一个时钟按钮。点击时钟打开详细时间 Picker，图标变为日历，点击可返回日期面板。设置 `presentation="picker"` 可显式使用日期列滚轮。

```demo
../example/demos/picker-calendar.vue
```

### 月份选择器

使用 `type` 属性切换选择器的类型，`type` 默认值为 `date`

```demo
../example/demos/picker-month.vue
```

### 多选

通过 `multiple` 属性选择多个日期，此时 `date` 为一个数组。

```demo
../example/demos/picker-multiple.vue
```

### 选择范围

通过 `range` 属性选择一个日期范围，此时 `date` 为 `[startDate, endDate]`。

```demo
../example/demos/picker-range.vue
```

### 日期限制

通过 `min` 和 `max` 属性来控制可选择的日期范围，使用 `disabled-date` 属性禁用不可选择的日期。

调整 min 或 max 会立即改变可选范围，已选日期由绑定值决定。

```demo
../example/demos/picker-limit.vue
```

### 日期时间

通过 `show-time` 开启日期+时间。字段通过 `panel-type`、独立 DatePicker 通过 `presentation` 选择内容形态：

- `calendar`：日历内容，带时间时使用相应的时间选择工具

- `calendarPicker`：底部左右按钮切换日历与时/分（秒）列
- `picker`：底部左右按钮切换年/月/日列与时/分（秒）列，编辑其中一部分会保留另一部分

```demo
../example/demos/picker-date-time.vue
```

## API

### Date Props

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `before-commit` | 显式字段保存守卫，使用 payload、done、context | `BeforeFieldCommit` | `undefined` |
| `clearable` | 允许清除；不会绕过禁用、只读或等待状态 | `boolean` | `true` |
| `date-fields` | 按数组顺序显示日期滚轮列，例如 `['month', 'day']` 显示月、日。 | `readonly DatePickerField[]`<br>`DatePickerField: 'month' \| 'year' \| 'day'` | 由 `type` 决定 |
| `shortcuts` | 点击闪电按钮展开的快捷项 | `DateShortcut[]` | — |
| `date-picker-props` | 日期面板展示选项，根拥有模型、规则和类型 | `DatePickerOptions` | `{}` |
| `default-open` | 非受控初始开关，仅创建时读取 | `boolean` | `false` |
| `default-value` | 非受控初始值，仅创建时读取 | `DateValue \| DateValue[]` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `false` |
| `disabled` | 禁用交互；字段未设时继承 FormItem/Form | `boolean` | 继承，最终 false |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `edit-mode` | 字段编辑模式；未设时继承 FormItem/Form | `FieldEditMode`<br>`'direct' \| 'popup'` | 继承，最终 popup |
| `empty-text` | 纯阅读模式的空内容文字 | `string` | 继承，最终 '-' |
| `empty-value` | 清空输出或同步工厂，不改变 emptyValues 识别 | `DateValue \| null \| (() => DateValue \| null \| undefined)` | `undefined` |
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
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `DateValue \| DateValue[] \| null` | `undefined` |
| `multiple` | Maple 多选；避免同时开启范围模式 | `boolean` | `false` |
| `open` | 受控编辑层开关 | `boolean` | `undefined` |
| `open-trigger-target` | 点击整个字段或仅图标打开；不限制键盘打开 | `field \| icon` | field |
| `panel-type` | Maple 字段面板形态，独立于 editMode | `calendar \| picker \| calendarPicker` | `calendar` |
| `picker-props` | Maple 日期/时间滚轮展示配置，不接管根模型与规则 | `DateWheelOptions` | `{}` |
| `placeholder` | 字段占位文字，未设跟随 Locale | `string` | `undefined` |
| `popup-container` | 编辑层挂载容器，false 保持原位 | `PopupContainer` | 共享容器缺省 |
| `popup-props` | Trigger 展示配置；运行时过滤根状态、模型、规则和控制监听器 | `Record<string, unknown>` | `{}` |
| `read-pretty` | 纯阅读展示，不渲染编辑器；独立于 readonly | `boolean` | 继承，最终 false |
| `readonly` | 只读；字段可聚焦复制，不改值或展开编辑 | `boolean` | 继承，最终 false |
| `separator` | 内容拼接或起止显示的分隔文字，允许空串 | `string` | `, ` |
| `show-time` | 启用时刻精度和时间选择，可见精度由格式决定 | `boolean` | `false` |
| `size` | 五档尺寸；字段遵循表单继承 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | 继承，最终 md |
| `time-fields` | 开启 `show-time` 后，按数组顺序显示时间滚轮列。 | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | 时、分、秒 |
| `time-zone` | IANA 时区；无效时区不会回退成有效可选值 | `string` | 系统本地时区 |
| `type` | 日期精度 | `date \| month \| year \| week \| quarter` | `date` |
| `use-virtual-scroll` | Maple scroll 视口使用虚拟渲染 | `boolean` | `true` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |
| `variant` | 字段外观 | `filled \| outline \| standard` | `outline` |

### Date Events

| 事件 | 触发时机 | 监听器参数 |
| --- | --- | --- |
| `update:modelValue` | 提交值时请求同步 v-model。 | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | 提交值发生变化。 | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `select` | 用户选择候选值，更新草稿。 | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `update:pickerValue` | 导航时请求更新可见日期。 | `value: Date \| string \| number` |
| `picker-value-change` | 日历视口发生变化。 | `value: Date \| string \| number, dates: Date \| undefined, texts: string` |
| `select-shortcut` | 快捷项被成功选用，传入原配置项。 | `shortcut: NonNullable<DateProps['shortcuts']>[number]` |
| `clear` | 用户执行清空操作。 | 无参数 |
| `click` | 用户点击字段触发区。 | `event: Event` |
| `focus` | 焦点进入字段。 | 无参数 |
| `blur` | 焦点离开字段。 | 无参数 |
| `update:open` | 请求同步打开状态，供 v-model:open 使用。 | `open: boolean` |
| `open-change` | 请求展开或收起。 | `open: boolean` |

监听器按顺序接收独立参数。`value` 由 `value-format` 决定，`dates` 是解析后的日期，`texts` 是按 `format` 得到的显示文本。

### Date Methods

| 方法名  | 说明 | 参数 | 返回值 |
| ------- | ---- | ---- | ------ |
| `focus` | 聚焦 | `-`  | `-`    |
| `blur`  | 失焦 | `-`  | `-`    |

### Date Slots

| 插槽名        | 说明         | 参数                                 |
| ------------- | ------------ | ------------------------------------ |
| `selected`    | 选择区域内容 | `-`                                  |
| `read` | 自定义纯阅读内容 | `{ value, text }` |
| `prefix`      | 前缀         | `-`                                  |
| `clear-icon`  | 清除图标     | `clear: (e: Event) => void`          |
| `suffix`      | 后缀         | `-`                                  |
| `suffix-icon` | 箭头图标     | `focus: boolean, popupOpen: boolean` |

### DatePicker Props

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `abbreviation` | 月份网格使用缩写，false 使用完整月份名 | `boolean` | `true` |
| `button-elevation` | Maple 内部日历按钮阴影 | `boolean \| number` | `true` |
| `color` | Maple 日历主题色 | `string` | 主题缺省 |
| `date-fields` | 按数组顺序显示日期滚轮列，例如 `['month', 'day']` 显示月、日。 | `readonly DatePickerField[]`<br>`DatePickerField: 'month' \| 'year' \| 'day'` | 由 `type` 决定 |
| `day-start-of-week` | 每周第一天，仅日历展示，整数 0～6 | `DateWeekStart` | `0` |
| `default-picker-value` | 初始日历视口，仅初始化读取；优先已选值，再用当前日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-value` | 非受控初始值，仅创建时读取 | `DateValue \| DateValue[]` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `true` |
| `disabled` | 禁用面板选择和提交 | `boolean` | `false` |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `elevation` | 面板阴影等级，false 关闭 | `boolean \| number` | `false` |
| `empty-value` | 清空输出或同步工厂，不改变 emptyValues 识别 | `DateValue \| null \| (() => DateValue \| null \| undefined)` | `undefined` |
| `format` | 显示与手输格式；函数只展示，无反向手输解析 | `string \| ((date: Date) => string)` | 按精度/时间配置 |
| `hint` | Maple 摘要提示，摘要区域显示时生效 | `string` | `Locale` |
| `interactive-mode` | Maple 日历视口模式；不是字段编辑模式 | `page \| scroll \| line` | `page` |
| `max` | 包含上界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `min` | 包含下界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `DateValue \| DateValue[] \| null` | `undefined` |
| `multiple` | Maple 多选；避免同时开启范围模式 | `boolean` | `false` |
| `picker-props` | Maple 日期/时间滚轮展示配置，不接管根模型与规则 | `DateWheelOptions` | `{}` |
| `picker-value` | 受控日历视口，不是选中值；范围视口含两个日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `presentation` | Maple 独立面板展示方式 | `calendar \| picker \| calendarPicker` | `calendarPicker` |
| `preview-shortcut` | 悬停/聚焦快捷项时预览，不提交 | `boolean` | `true` |
| `range` | Maple 通用独立面板的范围模式 | `boolean` | `false` |
| `readonly` | 只读面板，不改变候选或提交 | `boolean` | `false` |
| `shortcuts` | 快捷项；值或按需执行的同步值工厂，可含 format/disabled | `DateShortcut[]` | `[]` |
| `show-current` | 仅高亮当前日期，不改变选择或模型 | `boolean` | `true` |
| `show-now-button` | 显示“此刻”按钮，多选模式下隐藏 | `boolean` | `true` |
| `show-time` | 启用时刻精度和时间选择，可见精度由格式决定 | `boolean` | `false` |
| `time-fields` | 开启 `show-time` 后，按数组顺序显示时间滚轮列。 | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | 时、分、秒 |
| `time-zone` | IANA 时区；无效时区不会回退成有效可选值 | `string` | 系统本地时区 |
| `title-color` | Maple 摘要标题背景色，优先于 color | `string` | 主题缺省 |
| `touchable` | Maple 日历的触摸翻页；仍受视口模式和只读约束 | `boolean` | `true` |
| `type` | 日期精度 | `date \| month \| year \| week \| quarter` | `date` |
| `use-virtual-scroll` | Maple scroll 视口使用虚拟渲染 | `boolean` | `true` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |

### DatePicker Events

| 事件 | 触发时机 | 监听器参数 |
| --- | --- | --- |
| `update:modelValue` | 提交值时请求同步 v-model。 | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | 提交值发生变化。 | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `select` | 用户选择候选值，更新草稿。 | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `confirm` | 用户确认有效选择。 | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `update:pickerValue` | 导航时请求更新可见日期。 | `value: Date \| string \| number \| (Date \| string \| number)[]` |
| `picker-value-change` | 日历视口发生变化。 | `value: Date \| string \| number \| (Date \| string \| number)[], dates: Date \| undefined \| (Date \| undefined)[], texts: string \| string[]` |
| `select-shortcut` | 快捷项被成功选用，传入原配置项。 | `shortcut: NonNullable<DatePickerProps['shortcuts']>[number]` |

监听器按顺序接收独立参数。`value` 由 `value-format` 决定，`dates` 是解析后的日期，`texts` 是按 `format` 得到的显示文本。

### DatePicker Slots

`weekIndex` 表示一周的第 `n` 天，从周末的 `0` 开始

| 名称       | 说明               | 参数                                                                 |
| ---------- | ------------------ | -------------------------------------------------------------------- |
| `year`     | 自定义标题中的年   | `year: YYYY`                                                         |
| `month`    | 自定义标题中的月   | `year: YYYY` <br> `month: MM`                                        |
| `date`     | 自定义标题中的日期 | `year: YYYY` <br> `month: MM` <br> `date: DD` <br> `week: weekIndex` |
| `range`    | 自定义标题中的范围 | `choose: [startData, endDate]`                                       |
| `multiple` | 自定义标题中的多选 | `choose: ['YYYY-MM-DD' \| 'YYYY-MM']`                                |
| `actions` | 自定义面板底部的确认和“此刻”按钮 | `{ confirm, disabled, selectNow, nowDisabled }` |
| `extra` | 在面板底部按钮上方添加内容 | — |





## Types

```ts
import {
  Date as DateField,
  DatePicker,
  type DateProps,
  type DateInstance,
  type DatePickerProps,
  type DatePickerInstance,
} from '@maple-design/ui-vue'
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-date-calendar-disabled-opacity` | `0.4` | `opacity` |
| `--mp-date-calendar-line-height` | `60px` | `grid-auto-rows` |
| `--mp-date-calendar-month-height` | `320px` | `height` |
| `--mp-date-calendar-row-height` | `38px` | `grid-auto-rows`, `line-height` |
| `--mp-date-calendar-scroll-height` | `320px` | `height` |
| `--mp-date-calendar-selected-background-color` | `var(--mp-sys-color-action-primary)` | `background` |
| `--mp-date-calendar-selected-color` | `var(--mp-button-solid-text-color)` | `color` |
| `--mp-date-calendar-today-color` | `var(--mp-sys-color-content-brand)` | `background` |
| `--mp-date-input-trigger-outline-color` | `var(--mp-sys-color-action-primary)` | 组件样式 |
| `--mp-date-input-trigger-outline-offset` | `var(--mp-sys-space-1)` | 组件样式 |
| `--mp-date-input-trigger-outline-width` | `var(--mp-sys-space-1)` | 组件样式 |
| `--mp-date-input-trigger-padding` | `0` | `padding` |
| `--mp-date-picker-actions-padding` | `0 8px 12px 8px` | `padding` |
| `--mp-date-picker-body-background-color` | `#fff` | `background`, `background-color` |
| `--mp-date-picker-body-height` | `280px` | `height`, `min-height` |
| `--mp-date-picker-body-padding` | `0` | `padding` |
| `--mp-date-picker-border-radius` | `4px` | `border-radius` |
| `--mp-date-picker-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-date-picker-header-arrow-filter` | `opacity(0.54)` | `filter` |
| `--mp-date-picker-header-color` | `#555` | `color` |
| `--mp-date-picker-header-padding` | `4px 16px` | `padding` |
| `--mp-date-picker-main-color` | `rgba(0, 0, 0, 0.87)` | `color` |
| `--mp-date-picker-min-width` | `290px` | `min-width` |
| `--mp-date-picker-panel-background-color` | `var(--mp-sys-color-surface-overlay)` | `background`, `box-shadow` |
| `--mp-date-picker-panel-border` | `var(--mp-color-border-2)` | `border` |
| `--mp-date-picker-panel-date-width` | `265px` | `flex`, `min-width`, `width` |
| `--mp-date-picker-panel-preferred-width` | `var(--mp-date-picker-popover-width)` | `width` |
| `--mp-date-picker-panel-border-radius` | `8px` | `border-radius` |
| `--mp-date-picker-popover-gap` | `32px` | `max-height`, `max-width` |
| `--mp-date-picker-popover-max-height` | `calc(100dvh - var(--mp-date-picker-popover-gap))` | `max-height` |
| `--mp-date-picker-popover-width` | `calc(var(--mp-date-picker-panel-date-width) + 2px)` | `width` |
| `--mp-date-picker-range-background-color` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-date-picker-range-disabled-background-color` | `var(--mp-color-fill-1)` | `background` |
| `--mp-date-picker-range-preview-background-color` | `var(--mp-color-fill-2)` | `background` |
| `--mp-date-picker-range-preview-outline` | `1px dashed var(--mp-sys-color-action-primary)` | `outline` |
| `--mp-date-picker-title-background-color` | `var(--mp-date-picker-body-background-color)` | `background` |
| `--mp-date-picker-title-color` | `var(--mp-color-text-1)` | `color` |
| `--mp-date-picker-title-date-font-size` | `34px` | `font-size` |
| `--mp-date-picker-title-date-font-weight` | `500` | `font-weight` |
| `--mp-date-picker-title-date-height` | `48px` | `min-height` |
| `--mp-date-picker-title-date-justify-content` | `normal` | `justify-content` |
| `--mp-date-picker-title-date-range-font-size` | `20px` | `font-size` |
| `--mp-date-picker-title-height` | `105px` | `min-height` |
| `--mp-date-picker-title-hint-color` | `var(--mp-color-text-3)` | `color` |
| `--mp-date-picker-title-hint-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-date-picker-title-padding` | `16px` | `padding` |
| `--mp-date-picker-title-year-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-date-picker-title-year-font-weight` | `500` | `font-weight` |
| `--mp-date-picker-title-year-margin-bottom` | `8px` | `margin-bottom` |
| `--mp-date-picker-title-year-min-height` | `21px` | `min-height` |
| `--mp-date-picker-wheel-font-size` | `5cqi` | `font-size` |
| `--mp-date-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-date-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-date-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-date-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |
| `--mp-day-picker-content-item-button-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-day-picker-content-item-button-height` | `32px` | `height`, `inset-inline-end`, `inset-inline-start`, `top`, `width` |
| `--mp-day-picker-content-item-button-width` | `32px` | `width` |
| `--mp-day-picker-content-item-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-day-picker-content-item-min-height` | `21px` | `min-height` |
| `--mp-day-picker-content-item-padding` | `2px 0` | `padding` |
| `--mp-day-picker-content-item-width` | `14.28%` | `width` |
| `--mp-day-picker-head-item-color` | `rgba(0, 0, 0, 0.38)` | `color` |
| `--mp-day-picker-head-item-font-weight` | `600` | `font-weight` |
| `--mp-day-picker-head-item-padding` | `8px 0` | `padding` |
| `--mp-month-picker-item-button-max-width` | `140px` | `max-width` |
| `--mp-month-picker-item-height` | `56px` | `height` |
| `--mp-month-picker-item-width` | `33%` | `width` |
| `--mp-month-picker-padding` | `0 12px` | `padding` |
| `--mp-year-picker-item-button-max-width` | `140px` | `max-width` |
| `--mp-year-picker-item-height` | `56px` | `height` |
| `--mp-year-picker-item-width` | `33%` | `width` |
| `--mp-year-picker-padding` | `0 12px` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-date-calendar-selected-background-color: var(--mp-sys-color-action-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
