# Map 地图

基于 `@sparknest/map-core` 多厂商适配内核构建的地图选点组件，统一支持 AMap（高德）、QQMap（腾讯 2D）、QQMap GL（腾讯 WebGL `TMap`）、Google Maps 与 Baidu MapGL。组件内零内置密钥、零硬编码网关地址；厂商密钥、搜索与逆地理服务全部由应用通过 `setPropsDefaults` 或实例属性显式注入。

## 全局默认属性与局部覆盖

```ts
import {
  Map,
  MapSelect,
  createAdcodeResolver,
  type MapProps,
  type MapInstance,
  type MapExpose,
  type MapEmits,
  type MapSelectProps,
  type MapSelectInstance,
  type MapSelectExpose,
  type MapSelectEmits,
  type MapSelectSlots,
  type MapSelectReadSlotProps,
  type MapSelectPopupProps,
  type MapPoiKey,
  type MapFieldNames,
  type MapValue,
  type MapSuggestion,
  type MapStatus,
  type MapPhase,
  type MapLoadErrorSource,
} from '@maple-design/ui-vue'

// 单属性回调与枚举类型请通过属性索引访问（如 MapProps['vendor'] / MapProps['geocoder'] / MapProps['search']）
// 底层引擎类型（MapProvider / ControlsPluginOptions / LocateResult / MapError 等）请直接从 @sparknest/map-core（或 /controls）导入

type MapPoiKey =
  | 'longitude'
  | 'latitude'
  | 'address'
  | 'name'
  | 'province'
  | 'city'
  | 'adcode'
  | 'countryCode'
  | 'country'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-map-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-map-canvas-background-color` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-map-glass-backdrop-filter` | `saturate(180%) blur(14px)` | `backdrop-filter` |
| `--mp-map-glass-background-color` | `color-mix(in srgb, var(--mp-sys-color-surface-overlay) 88%, transparent)` | `background-color` |
| `--mp-map-glass-border-color` | `color-mix(in srgb, var(--mp-sys-color-border-default) 80%, transparent)` | `border-color` |
| `--mp-map-glass-shadow` | `var(--mp-sys-shadow-md)` | `box-shadow` |
| `--mp-map-min-height` | `280px` | `min-height` |
| `--mp-map-poi-address-color` | `color-mix(in srgb, var(--mp-sys-color-content-on-dark) 66%, transparent)` | `color` |
| `--mp-map-poi-address-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-map-poi-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background-color` |
| `--mp-map-poi-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-map-poi-edit-color` | `color-mix(in srgb, var(--mp-sys-color-content-on-dark) 68%, transparent)` | `color` |
| `--mp-map-poi-max-width` | `320px` | `max-width` |
| `--mp-map-poi-name-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-map-poi-name-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-map-poi-name-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-map-poi-padding-horizontal` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-map-poi-padding-vertical` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-map-poi-shadow` | `var(--mp-sys-shadow-lg)` | `box-shadow` |
| `--mp-map-poi-translate-y` | `-12px` | `transform` |
| `--mp-map-position-dot-color` | `var(--mp-sys-color-surface-tooltip)` | `color` |
| `--mp-map-position-dot-size` | `10px` | `width`, `height` |
| `--mp-map-search-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-map-search-box-padding-horizontal` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-map-search-box-padding-vertical` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-map-search-empty-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-map-search-empty-padding` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-map-search-item-address-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-map-search-item-address-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-map-search-item-background-color-hover` | `var(--mp-sys-option-background-color-hover)` | `background-color` |
| `--mp-map-search-item-background-color-selected` | `var(--mp-sys-option-background-color-selected)` | `background-color` |
| `--mp-map-search-item-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-map-search-item-name-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-map-search-item-name-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-map-search-item-padding-horizontal` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-map-search-item-padding-vertical` | `var(--mp-sys-space-3)` | `padding` |
| `--mp-map-search-margin` | `var(--mp-sys-space-4)` | `margin` |
| `--mp-map-search-width` | `calc(100% - 2 * var(--mp-sys-space-4))` | `width` |
| `--mp-map-sheet-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-map-sheet-header-padding-horizontal` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-map-sheet-header-padding-vertical` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-map-tips-background-color` | `color-mix(in srgb, var(--mp-sys-color-surface-overlay) 82%, transparent)` | `background-color` |
| `--mp-map-tips-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-map-tips-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-map-tips-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-map-tips-padding-horizontal` | `var(--mp-sys-space-5)` | `padding` |
| `--mp-map-tips-padding-vertical` | `var(--mp-sys-space-2)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-map-search-width: 320px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。控件插件通过中立变量 `--sparknest-map-control-*` 在 `&__viewport` 内桥接至 `--mp-sys-*`，需要单独定制控件外观时可覆盖对应 `--sparknest-map-control-*` 变量。内部变量不属于公共 API。

<!-- component-css-variables:end -->
