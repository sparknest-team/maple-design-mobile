# 容器与表单对齐规范

Maple（移动端）与 Cedar（桌面端）共享同一套跨端**容器内边距刻度、三级边距职责与容器显式 `flush` 贴边契约**。无论是页面级平铺表单、独立卡片，还是 `Card`、`Section`、`Collapse`、`Tabs`、`Dialog` 内嵌 `Cell`、无边框 `List` 与延迟编辑表单，标题、标签、正文与内缩分割线始终锁定在同一条垂直基准线上，且组件之间保持**零私有 DOM 耦合**。

---

## 核心原则：三级边距职责与统一刻度

组件库禁止在「流式布局层」与「表面容器层」同时叠加水平内边距：

| 层级 | 代表组件 | 默认水平内边距（`md`） | 职责说明 |
| --- | --- | --- | --- |
| **1. 表面容器层（Surface Container）** | `Card`、`Section(outline \| tonal)`、`List`、`Cell`、`Collapse` | **`16px`**（`--{p}-sys-space-6`） | 提供独立背景、描边或整行点击热区，统一遵循五档水平刻度：`xs: 8px`、`sm: 12px`、`md: 16px`、`lg: 20px`、`xl: 24px` |
| **2. 纯流式布局层（Flow Wrapper）** | `Form`、`Section(plain \| heading-line)`、`PageHeader` | **`0px`** | 自身无卡片描边或底色，左右 `padding-inline: 0`，对称贴合父容器的内容区边界，绝不私自缩进单侧 |
| **3. 字段内控件层（Field Control）** | `Input(standard)`、`readPretty`、`edit-mode="popup \| click \| dblclick"` | 文本起点 **`0px`** | 无边框控件与只读/延迟编辑态的文字起点与标签基准线严丝合缝；需要悬停胶囊热区时在组件自身内部外扩 |

---

## 场景一：独立表面容器统一 `16px` 基准线

当 `Card`、`Section(variant="outline" | "tonal")`、`List`、`Cell`、`Collapse` 在页面中上下并列摆放时，默认 `md` 档位的正文起点、分割线起点与右侧尾部操作统一对齐在 **`16px`**（`--mp-sys-space-6` / `--c-sys-space-6`），消除历史 `12px`、`13px`、`16px`、`20px` 混用导致的锯齿感。

<img src="./assets/alignment/03-maple-standalone-containers.png" alt="Maple 独立容器横向基准线统一为 16px 前后对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## 场景二：无边框分区 `Section(plain)` 左右严格对称

`Section(variant="plain" | "heading-line")` 属于纯流式布局分组而非卡片表面，头部标题区与下方 `.mp-section__surface` / `.c-section__surface` 两侧均为 `0px` 内边距，交由页面容器或外层 `Card` 统一控制留白，使顶部 `extra` 操作按钮与内部表单项右侧控件完全平齐。

<img src="./assets/alignment/04-maple-section-plain-asymmetry.png" alt="Section plain 模式右侧内边距对称修复前后对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## 场景三：表单 Cell 模式与延迟编辑态的文字基准线对齐

### 移动端 Maple：`Form`（`layout="horizontal"` + `item-divider`）与 `Cell` 混排

- **纯流式职责**：`Form` 本身不内置左右外边距。整页平铺时由页面包裹 `16px` 容器（或放入自带 `16px` 内边距的 `Card` / `Section(outline)` 中），即可与同级 `Cell` 共享 `16px` 基准线。
- **弹窗选择态（`edit-mode="popup"`）零内缩**：触发区 `.mp-field-presentation__reference` 水平内边距为 `0`，与同行 `Input(variant="standard")` 及 `read-pretty` 阅读态的值文本起点完全一致。

<img src="./assets/alignment/02-maple-form-cell-mode-mismatch.png" alt="Maple 表单 Cell 模式与移动端 Cell 及弹窗编辑态对齐前后对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

### 桌面端 Cedar：`edit-mode="click" | "dblclick"` 组件内胶囊外扩

桌面端原位点击编辑需要悬停灰色胶囊底色与右侧编辑铅笔图标，同时又要与 `read-pretty` 只读行保持文字左边缘 `0px` 对齐。`.c-field-presentation__reference` 在组件自身锚点容器内通过 **`margin-inline: -8px; padding: 0 8px`** 将胶囊热区向文字外侧扩展，既保留悬停反馈与浮层锚点几何尺寸，又消除文字右移与切换跳动。

<img src="./assets/alignment/05-cedar-click-edit-vs-readpretty.png" alt="Cedar click 原位编辑态与 readPretty 只读态胶囊对齐前后对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## 场景四：容器内嵌 `Cell` / 无边框 `List` 的显式 `flush` 方案

当自带 `16px` 内边距与整行交互反馈的 `Cell`、无边框 `List(:bordered="false")` 或通栏 `Table` 放进带内边距的外层容器时：

1. **未开启 `flush`**：父容器 `16px` + 子组件 `16px` 会叠加成 `32px` 双重缩进，且按压背景四周留下白边死区；
2. **仅将子组件设为 `padding-inline: 0`（反例）**：水波纹（Ripple）、悬停高亮与分割线会被父容器的 `16px` `padding` 截断在半空中；
3. **跨组件 CSS 负外边距抵消（反例）**：容易因中间包裹层（如 `v-for` 容器、权限包装节点、表单分组）导致选择器组合爆炸与私有 DOM 紧耦合。

### 统一解法：外层容器开启 `flush`

全库所有带正文内边距的容器组件均统一提供 **`flush`** 属性——**只清零容器正文区（Body）的内边距，保留标题栏（Header）与页脚（Footer）原有的 `16px` 内边距**；内部 `Cell` 或 `List` 保持自身原生 `16px` 内边距不变，从而让水波纹与悬停底色 100% 贴满容器边缘，同时文字精准锁定在 `16px` 基准线上，无论中间隔多少层自定义 DOM 包装都稳定生效：

<img src="./assets/alignment/01-maple-cell-in-card-solution.png" alt="Maple Card 内嵌 Cell 开启外层 flush 与双重缩进、padding: 0 截断水波纹三方案对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

<img src="./assets/alignment/06-cedar-containers-and-nested-list.png" alt="Cedar 独立容器对齐与 Card 开启 flush 内嵌无边框 List 对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

### 全库容器 `flush` 支持矩阵

| 容器组件 | `flush` 行为说明 | 父子继承与单项覆盖 |
| --- | --- | --- |
| `Card` | 清零正文区内边距及无页头/无页脚时的首尾空隙，保留标题与页脚内边距 | — |
| `Section` | 清零正文区内边距，保留标题区内边距（`plain` / `heading-line` 本身为 `0`，开启后同样为 `0`） | — |
| `Collapse` / `CollapseItem` | 清零折叠面板展开内容区内边距，保留折叠标题栏内边距 | `CollapseItem` 默认继承父级 `Collapse` 的 `flush`，也可传 `:flush="true \| false"` 单独覆盖 |
| `Tabs` / `TabPane` / `TabItem` | 清零标签页面板内容区默认上下内边距（及纵向标签页的内容起始间距） | `TabPane` / `TabItem` 默认继承父级 `Tabs` 的 `flush`，也可单独传 `:flush="true \| false"` 覆盖 |
| `Dialog` | 常规模式（非 `simple`）下清零正文内容区内边距，保留标题栏与底部按钮栏内边距 | 支持组件属性与 `Dialog.open({ simple: false, flush: true })` |
| Cedar `Drawer` | 清零抽屉正文区内边距，保留页头与页脚内边距 | 支持组件属性与 `Drawer.open({ flush: true })` |

*(注：`Popup`、`FloatingPanel`、`Paper`、`Form`、`Layout` 默认即为 `0` 内边距，天然支持贴边内容，无需额外设置 `flush`。)*

### 常用组合示例

```html
<!-- 1. Card / Section 内嵌整行 Cell（无论直系还是包裹自定义 div 均统一加 flush） -->
<mp-card title="账户与安全" flush>
  <mp-cell title="修改手机号" border clickable ripple>
    <template #extra>138****8888</template>
  </mp-cell>
  <mp-cell title="登录设备管理" clickable ripple />
</mp-card>

<!-- 2. Collapse 手风琴：全局开启 flush，单个纯文本面板通过 :flush="false" 保留内边距 -->
<mp-collapse v-model="activeNames" flush>
  <mp-collapse-item name="devices" title="已绑定终端（贴边列表）">
    <mp-cell title="iPhone 16 Pro" border clickable ripple />
    <mp-cell title="Pad 巡检终端" clickable ripple />
  </mp-collapse-item>
  <mp-collapse-item name="notice" title="安全说明（常规正文）" :flush="false">
    更换主设备后将在 24 小时内限制大额资产调拨操作。
  </mp-collapse-item>
</mp-collapse>

<!-- 3. Tabs 标签页：列表页签贴边铺满，表单页签保留常规留白 -->
<mp-tabs v-model="activeTab">
  <mp-tab-pane name="list" title="待办清单" flush>
    <mp-cell title="虹桥站冬季巡检" border clickable ripple />
    <mp-cell title="嘉定仓电芯复核" border clickable ripple />
  </mp-tab-pane>
  <mp-tab-pane name="filter" title="筛选条件">
    <mp-form layout="vertical">
      <mp-form-item label="关键词"><mp-input /></mp-form-item>
    </mp-form>
  </mp-tab-pane>
</mp-tabs>
```

---

## 组件开发与改动检查清单

后续新增或调整任何容器、列表与表单组件时，必须满足以下对齐约束：

1. **五档容器刻度一致**：带边框或底色的表面容器必须对齐 `xs(8px) / sm(12px) / md(16px) / lg(20px) / xl(24px)` 水平内边距刻度。
2. **显式 `flush` 零耦合契约**：带正文内边距的容器组件必须提供 `flush?: boolean` 清零正文内边距（复合面板如 `Collapse` / `Tabs` 须同时支持父级统一开启与子项布尔覆盖）；**严禁编写跨组件负外边距选择器抵消父容器 `padding`**。
3. **流式包装器零水平内边距**：无边框/无底色的布局包装组件不得设置非对称或隐式左右内边距。
4. **热区外扩不移字**：表单原位编辑触发器如需悬停胶囊底色，必须在组件自身锚点内部通过负 `margin-inline` + 等量 `padding-inline` 外扩，保证文字起点锁定在 `0px`。
