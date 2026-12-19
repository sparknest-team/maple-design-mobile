# Design Token 与 CSS 变量分层

Maple 使用四层 CSS 变量（Design Token）体系管理颜色、排版、间距、圆角、动效与层级，并与桌面端组件库 Cedar 保持一致的语义角色（Maple 前缀为 `--mp-`，Cedar 前缀为 `--c-`）。

- 查找每个组件可覆盖的具体变量名、默认值与消费属性，请参阅 [组件 CSS 变量参考](/zh-CN/guide/design-token-reference/)。
- 了解内置品牌主题切换与 `ThemeProvider` 用法，请查阅 [主题定制](/zh-CN/themes/)。

## 四层模型

| 层级 | 命名格式 | 职责 | 业务使用建议 |
| --- | --- | --- | --- |
| Foundation / Reference | `--mp-color-*`、`--mp-primary-*` 等 | 原始色板、灰阶与基础刻度，定义“基础值是什么” | 仅供主题底层映射，不建议业务样式直接依赖 |
| System | `--mp-sys-{category}-{role}` | 跨组件的稳定语义角色，定义“用于什么场景” | 全局主题或区域级语义定制时覆盖 |
| Component | `--mp-{component}-...` | 单个组件对外开放的样式定制入口 | **业务定制单个组件外观的首选入口** |
| Internal | `--mp-internal-{component}-...` | 组件内部节点协作、运行时测量等私有实现变量 | 属于私有实现细节，禁止外部覆盖或依赖 |

除 `:root` 上的静态主题变量外，还包含以下运行时与回退机制：

- **实例属性通道**：由组件 Props 在实例节点按需写入（如 `--mp-divider-opacity`），用于将属性值传入样式层，不在 `:root` 提供全局主题默认值。
- **可选覆盖回退（`initial`）**：如 `--mp-sys-font-family`、`--mp-verification-code-cell-height` 默认声明为 `initial`，未覆盖时自动走消费处 `var()` 的回退逻辑（例如跟随组件 `size` 档位或宿主字体）；需要恢复默认回退时，可在实例上显式设为 `initial`（不要使用 `unset`，以免继承祖先同名变量）。
- **宿主安全区变量**：`--mp-safe-area-top / right / bottom / left` 属于运行宿主环境值，不由品牌主题覆写；设备边缘留白请结合 [SafeArea](/zh-CN/components/safe-area/) 管理。

## 覆盖与选用建议

1. **只改单个组件或局部区域**：优先覆盖对应的公开 **Component Token**（如 `--mp-dialog-background-color`、`--mp-button-border-radius`），影响范围最可控。
2. **切换整套品牌或明暗风格**：使用 `<mp-theme-provider>` 切换内置主题预设（如 `Themes.default`、`Themes.firefly`），或在主题层覆盖 **System Token**。
3. **避免越层硬编码**：不要在业务中依赖 `--mp-internal-*` 内部变量；修改任何背景表面时，请成对检查文字、图标、边框与交互态的对比度。

```css
/* 定向定制单个弹窗，不影响其他浮层 */
.custom-dialog {
  --mp-dialog-background-color: #fff8ef;
}

/* 在自定义主题作用域统一调整浮层表面语义色 */
.warm-theme {
  --mp-sys-color-surface-raised: #fff8ef;
}
```

## System Token 目录

### 颜色语义角色

| 变量名 | 默认映射 | 适用场景与说明 |
| --- | --- | --- |
| `--mp-sys-color-surface-page` | `var(--mp-color-bg-1)` | 应用页面底色，不用于弹窗面板。 |
| `--mp-sys-color-surface-default` | `var(--mp-color-bg-2)` | 卡片、普通容器及展开后的常规内容表面。 |
| `--mp-sys-color-surface-raised` | `var(--mp-color-bg-3)` | 高于普通内容的浮层表面，如 Dialog、Popup。 |
| `--mp-sys-color-surface-overlay` | `var(--mp-color-bg-5)` | 下拉菜单、Popover、FloatingPanel 等弹出内容表面（非遮罩）。 |
| `--mp-sys-color-surface-muted` | `var(--mp-color-fill-1)` | 弱化填充区域及 `filled` 表单控件默认底色。 |
| `--mp-sys-color-surface-tooltip` | `#373739` | 明暗主题下均保持深色的提示表面，与 `content-on-dark` 成对使用。 |
| `--mp-sys-color-scrim` | `rgba(0, 0, 0, 0.6)` | Dialog、Popup 等模态层背后的半透明压暗遮罩。 |
| `--mp-sys-color-content-primary` | `var(--mp-color-text-1)` | 标题、主要正文及普通表面上的主图标。 |
| `--mp-sys-color-content-secondary` | `var(--mp-color-text-2)` | 辅助说明、次要操作文字与 Divider 标签。 |
| `--mp-sys-color-content-tertiary` | `var(--mp-color-text-3)` | 占位文本与低强调说明。 |
| `--mp-sys-color-content-decorative` | `var(--mp-color-text-4)` | 空状态图形等非阅读类装饰元素，不用于需要阅读的文字。 |
| `--mp-sys-color-content-disabled` | `var(--mp-color-text-disabled)` | 禁用态文字与图标。 |
| `--mp-sys-color-content-on-dark` | `var(--mp-color-white)` | **已确认深色表面**上的反差文字与图标。 |
| `--mp-sys-color-content-on-bright` | `var(--mp-color-black)` | **已确认亮色表面**上的深色文字与图标，在暗色模式下也保持深色。 |
| `--mp-sys-color-content-brand` | `var(--mp-sys-color-action-primary)` | 普通表面上的品牌色文字、图标及同色描边。 |
| `--mp-sys-color-content-info` | `var(--mp-sys-color-status-info)` | 普通表面上的信息态文字、图标及同色描边。 |
| `--mp-sys-color-content-success` | `var(--mp-sys-color-status-success)` | 普通表面上的成功态文字、图标及同色描边。 |
| `--mp-sys-color-content-warning` | `var(--mp-sys-color-status-warning)` | 普通表面上的警告态文字、图标及同色描边。 |
| `--mp-sys-color-content-danger` | `var(--mp-sys-color-status-danger)` | 普通表面上的危险态文字、图标及同色描边。 |
| `--mp-sys-color-border-subtle` | `var(--mp-color-border-1)` | 弱分隔线与低强调边界。 |
| `--mp-sys-color-border-default` | `var(--mp-color-border-2)` | 常规控件描边与分割线。 |
| `--mp-sys-color-border-strong` | `var(--mp-color-border-4)` | 强调或激活状态下的清晰边框。 |
| `--mp-sys-color-action-primary` | `var(--mp-color-primary)` | 品牌主操作填充、激活选中态与焦点强调。 |
| `--mp-sys-color-status-info` | `var(--mp-color-info)` | 信息态填充与状态强调色。 |
| `--mp-sys-color-status-success` | `var(--mp-color-success)` | 成功态填充与状态强调色。 |
| `--mp-sys-color-status-warning` | `var(--mp-color-warning)` | 警告态填充与状态强调色。 |
| `--mp-sys-color-status-danger` | `var(--mp-color-danger)` | 危险态填充与状态强调色。 |
| `--mp-sys-color-state-hover` | `var(--mp-color-fill-2)` | 支持悬停设备上的中性悬停表面及通用填充层级。 |
| `--mp-sys-color-state-selected` | `var(--mp-color-primary-light-1)` | 选中项的浅品牌色填充表面。 |

### 间距、圆角、排版、动效、层级与控件高度

| 类别 | 变量名与默认值 | 设计用途 |
| --- | --- | --- |
| 间距 | `--mp-sys-space-1…8`：`2 / 4 / 6 / 8 / 12 / 16 / 20 / 24px` | 组件内边距、图标间距与 Space 等布局节奏。 |
| 圆角 | `--mp-sys-radius-sm / md / lg / pill`：`2 / 4 / 8 / 999px` | 常规控件、浮层面板与胶囊圆角。 |
| 字体族 | `--mp-sys-font-family`：`initial` | 全局字体入口；未设置时沿用宿主页面字体栈，品牌字体资源由应用自行加载。 |
| 字号 | `--mp-sys-font-size-xs / sm / md / lg / xl`：`12 / 13 / 14 / 16 / 18px` | 跨组件统一字号阶梯。 |
| 字重 | `--mp-sys-font-weight-regular / medium / semibold`：`400 / 500 / 600` | 常规、中等强调与强强调字重。 |
| 动效 | `--mp-sys-motion-duration-fast / standard / slow`：`120 / 180 / 240ms`<br>`--mp-sys-motion-easing-standard`：`cubic-bezier(0.4, 0, 0.2, 1)` | 状态切换与表面过渡基准；系统开启 `prefers-reduced-motion: reduce` 时自动抑制非必要过渡与装饰动画。 |
| 层级 | `--mp-sys-layer-behind / base / raised`：`-1 / 0 / 1`<br>`--mp-sys-layer-popup`：`2000`<br>`--mp-sys-layer-modal`：`2000` | 组件相对层叠顺序与弹出层、模态层堆叠层级。 |
| 控件高度 | `--mp-sys-control-height-xs / sm / md / lg / xl`：`44 / 48 / 52 / 56 / 60px`<br>`--mp-sys-control-touch-target`：`44px` | 移动端五档触控友好控件高度及最小点击命中尺寸。 |

### 圆角、几何形状（`shape`）与皮肤正交分层

组件圆角遵循“皮肤管全局默认、`shape` 管局部几何、`variant` 管视觉表面”的三层正交原则：

| 层级 | 控制入口 | 职责与适用场景 |
| --- | --- | --- |
| 皮肤默认圆角 | `--mp-sys-radius-sm / md / lg / pill` 与 `--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius` | 决定品牌或平台默认圆角基调（如移动端 `Search` 默认引用 `sys-radius-pill`，`Themes.firefly` 默认将按钮设为胶囊圆角），切换皮肤无需改动业务模板。 |
| 局部几何语义 | 组件 `shape` 属性（`Button` 支持 `'default' \| 'rounded' \| 'pill' \| 'circle'`；`ButtonGroup`、`Tag`、`Search` 支持 `'default' \| 'rounded' \| 'pill'`） | `'default'` 跟随当前主题圆角变量；显式传入 `'rounded'`、`'pill'` 或 `'circle'` 可双向指定局部几何形态（例如在 `Themes.firefly` 下通过 `shape="rounded"` 局部切回常规圆角矩形）。 |
| 视觉表面层级 | 组件 `variant` 属性（`default`、`standard`、`outline`、`tonal`、`text` 等） | 仅控制背景填充、描边与文字层次，与外轮廓圆角完全正交，可任意自由组合。 |

## 组件 Token 命名规律

公开组件 Token 按“组件 → 部位 → 变体／状态／尺寸 → 交互态 → CSS 属性职责”组织：

```text
--mp-{component}-{part?}-{variant/status/size?}-{state?}-{property}
```

| 维度 | 说明 | 示例 |
| --- | --- | --- |
| `part` | 组件内可独立定制的子部位（无子部位可省略） | `--mp-dialog-title-text-color`、`--mp-card-close-button-background-color` |
| `variant` | 外观变体（如 `outline`、`filled`、`standard`、`tonal`） | `--mp-field-variant-filled-background-color` |
| `status` | 语义状态（如 `primary`、`info`、`success`、`warning`、`danger`） | `--mp-dialog-status-danger-color` |
| `size` | 尺寸档位（`xs`、`sm`、`md`、`lg`、`xl`） | `--mp-card-size-sm-title-font-size` |
| `state` | 交互或可用性状态（`hover`、`focus-visible`、`active`、`disabled`、`selected`、`error`） | `--mp-field-variant-filled-background-color-hover` |
| `property` | 实际控制的样式属性 | `background`、`border-color`、`text-color`、`padding` |

常见交互态优先级约定：

- **禁用与只读优先**：`disabled` 优先于 `error`、`selected`、`focus` 与 `hover`，禁用态不触发按压或悬停高亮。
- **填充型输入控件（`filled`）**：遵循默认 `fill-1` → 悬停 `fill-2` → 聚焦 `fill-3` 的递进层级，聚焦与悬停同时存在时以聚焦态为准。
- **焦点区分**：`focus` 表示输入或容器处于焦点状态，`focus-visible` 专用于键盘可见焦点指示。

## 作用域、局部主题与 Teleport 弹层

使用 CSS 变量做局部定制时，需要注意两条浏览器与组件边界：

1. **别名在声明处解析**：CSS 自定义属性中的 `var()` 在变量**声明节点**求值后再向后代继承。由于组件默认变量声明在 `:root`（如 `--mp-popup-content-background-color: var(--mp-sys-color-surface-raised)`），仅在某个普通节点上覆盖 `--mp-sys-color-surface-raised`，并不会让后代重新计算 `:root` 上已解析的组件变量。
2. **Teleport 改变真实 DOM 祖先**：Popup、Dialog、Picker、Tooltip、FloatingPanel 等弹层默认挂载到 `body`，按**实际挂载位置的 DOM 祖先**继承原生 CSS，而不是按模板调用位置继承。

| 场景 | 推荐方式 |
| --- | --- |
| 全局切换亮／暗或品牌主题 | 在应用根节点包裹 `<mp-theme-provider>` 并响应式更新 `theme`。 |
| 局部子树切换亮／暗主题 | 使用嵌套 `<mp-theme-provider theme="dark">`；显式 `theme` 边界会自动重建该作用域内的 System 与组件变量别名。 |
| 局部微调个别组件变量 | 使用 `<mp-theme-provider :style-vars="...">`，或在目标容器直接覆盖对应的**公开 Component Token**。 |
| 局部修改 System 色并联动组件 | 使用带 `theme` 的 `ThemeProvider`，或在同一局部容器同时声明需要联动的 Component Token。 |
| 定制 Teleport 到 `body` 的弹层 | 库内声明式弹层会自动通过 Vue 上下文继承外层 `ThemeProvider`；若使用普通 CSS 类名覆盖，需配合 `popup-container` 将变量写在真实挂载宿主上，或使用组件的面板样式属性。 |
| 分别定制弹层面板与遮罩 | 面板与遮罩（backdrop）是兄弟节点，面板 `style` 上的变量不会传给遮罩；遮罩变量请写在共同挂载宿主或通过 `overlay-style` 传入。 |
| 跨文档（同源 `iframe`）挂载 | `popup-container` 传入 `iframe` 内的 `HTMLElement` 时，目标文档需独立加载组件样式表并提供主题变量。 |

```css
/* 在自定义挂载宿主上成对定制 Popup 面板背景与文字 */
.portal-host {
  --mp-popup-content-background-color: #182230;
  --mp-popup-content-text-color: #f8f9fc;
}
```
