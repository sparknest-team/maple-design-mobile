# Map 地图

基于 `@sparknest/map-core` 多厂商适配内核构建的地图选点组件，统一支持 AMap（高德）、QQMap（腾讯 2D）、QQMap GL（腾讯 WebGL `TMap`）、Google Maps 与 Baidu MapGL。组件内零内置密钥、零硬编码网关地址；厂商密钥、搜索与逆地理服务全部由应用通过 `setPropsDefaults` 或实例属性显式注入。

## 基础示例

### 本地调试密钥配置

优先读取 `.env.development.local`，未配置时回退 `localStorage` 并通过 `Map.setPropsDefaults` 自动同步至本页全部示例（未配置密钥时各示例自动回退本地无密钥演示模式）。注意：腾讯 2D（`qqmap`）默认直通内置检索与逆地理，而腾讯 GL（`qqmapgl`）内置 `TMap.service` 需在腾讯控制台为该 Key 额外勾选「WebServiceAPI（域名白名单）」，或传入业务 `search` / `geocoder` 函数替换。

```demo
../example/demos/sdk-config.vue
```

### 基础用法

无需密钥即可运行本地位置模型示例。点击按钮更新受控位置对象；组件不原地修改外部传入的引用。

```demo
../example/demos/basic.vue
```

### 弹窗选点与异步检索

移动端 `MapSelect` 默认使用无边框 `FieldReference` 参考行触发器（`editMode="direct"` 时切换为 `FieldDecorator` 边框触发器），点击后打开标准底部 `Popup` + `EditorPanel` 抽屉选点面板，编辑期间隔离草稿；未选择地址时地图中心气泡显示「请选择」，确认按钮保持禁用直至用户完成选点；开启 `clearable` 且存在已选值或草稿时，弹层底部提供「清空」按钮；传入 `(query, { signal })` 搜索函数与逆地理处理器即可完成异步检索、取消过期请求和坐标回填。

```demo
../example/demos/picker.vue
```

## 内容与展示

### 原生 SDK 覆盖物扩展

地图进入 `ready` 状态后，可通过实例方法 `getMap()` 直接调用 `@sparknest/map-core` v1.3 统一句柄接口 `addMarker`、`addMarkerLayer`、`addPolyline`、`addPolygon`、`addCircle` 与 `addInfoWindow` 绘制业务覆盖物（纯坐标输入，零 `new LngLat()` 包装），并在卸载时调用 `.remove()` 销毁。

```demo
../example/demos/overlays.vue
```

## 数据与选项

### 字段别名与范围映射

通过 `fieldNames` 将 9 个标准 POI 字段（含 `province`）映射为业务字段名，`fields` 控制参与同步的字段子集；仅传入坐标时自动调用逆地理补全缺失字段，并保留业务对象上的非地图属性。

```demo
../example/demos/field-alias.vue
```

## 外观与状态

### 表单状态与阅读态

`MapSelect` 与 `PeopleSelect` 共享同一套表单状态协议：支持 `outline` / `filled` / `standard` 外观变体、`disabled`、`readOnly`、`readPretty`、`emptyValue`、`emptyText` 与自定义 `#read` 插槽。

```demo
../example/demos/form-states.vue
```

### 编辑模式切换

支持在运行期动态切换 `MapSelect` 的 `editMode`（`direct` / `popup`）与阅读态，以及内联 `Map` 的可编辑 / 只读（`readOnly`）/ 禁用（`disabled`）状态与地址微调按钮（`showEditButton`）。

```demo
../example/demos/edit-mode.vue
```

## 全局默认属性与局部覆盖

推荐在应用启动入口统一通过 `Map.setPropsDefaults` 注入地图厂商、密钥与代理地址，单个组件实例仍可通过 Props 局部覆盖：

```ts
import { Map, MapSelect } from '@maple-design/ui-vue'

Map.setPropsDefaults({
  vendor: 'amap',
  apiKey: import.meta.env.VITE_MAP_KEY,
  serviceHost: import.meta.env.VITE_AMAP_SERVICE_HOST,
})

// MapSelect 未显式传入引擎属性时自动继承 Map.setPropsDefaults
MapSelect.setPropsDefaults({
  clearable: true,
})
```

## API

从 `@maple-design/ui-vue` 或 `@maple-design/ui-vue/map` 导入 `Map`、`MapSelect` 及 `createAdcodeResolver`。

### Map Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `model-value` (`v-model`) | `MapValue \| null` | `undefined` | 受控位置对象；组件不原地修改传入对象。 |
| `default-value` | `MapValue \| null` | `undefined` | 非受控初始位置对象，仅创建时读取。 |
| `vendor` | `MapProps['vendor']` | `'amap'` | 地图厂商：`'amap' \| 'qqmap' \| 'qqmapgl' \| 'google' \| 'bmapgl'`（`qqmap` 为轻量 2D；`qqmapgl` 为 WebGL `TMap`，内置 `TMap.service` 需在腾讯控制台勾选「WebServiceAPI（域名白名单）」或由 `search` / `geocoder` 函数替换）。 |
| `api-key` | `string` | `undefined` | 厂商 JSAPI 密钥；未配置时运行在本地选点模式。 |
| `security-js-code` | `string` | `undefined` | 高德 JSAPI 开发态安全密钥（生产推荐改用 `serviceHost` Nginx 代理模式）。 |
| `service-host` | `string` | `undefined` | 高德官方推荐的 `serviceHost` Nginx 代理地址，避免在前端暴露 `securityJsCode`。 |
| `map-id` | `string` | `'DEMO_MAP_ID'` | Google Maps `AdvancedMarkerElement` 所需 `mapId`（未显式传入时默认 `'DEMO_MAP_ID'`）。 |
| `sdk-url` | `string` | `undefined` | 自定义厂商 SDK 脚本加载地址。 |
| `plugins` | `string[]` | `undefined` | 附加扩展插件 / `libraries` 列表（与各厂商默认内置插件并集去重，支持 `amap` / `qqmap` / `qqmapgl` / `google`；按内容值签名比对，模板内联数组不会触发地图重建）。 |
| `language` | `string` | `undefined` | SDK 语言设置（如 `'zh-CN'`、`'en-US'`；用于 Google Maps 等海外多语言场景）。 |
| `region` | `string` | `undefined` | SDK 区域偏置（如 `'CN'`、`'US'`）。 |
| `coordinate-type` | `MapProps['coordinateType']` | 跟随厂商默认 | 对外交互坐标系：`'wgs84' \| 'gcj02' \| 'bd09'`（`google` 默认 `'wgs84'`，其余默认 `'gcj02'`，边界自动双向转换）。 |
| `adcode-resolver` | `AdcodeResolver` | `undefined` | 6 位行政区划码补齐函数；可通过 `createAdcodeResolver(regionTree)` 注入省市区级联树或按需接入 `@sparknest/area-data`。 |
| `locator` | `Locator` | 浏览器 Geolocation | 可插拔定位器，便于接入微信 JS-SDK、小程序 WebView 或混合 App 原生定位桥（返回原始坐标可附带 `coordinateType` 自动转换）。 |
| `loader` | `MapLoaderOptions` | `undefined` | SDK 加载超时、轮询间隔、重试与 CSP `nonce` 配置（按标量值签名比对，模板内联对象不会触发地图重建）。 |
| `provider` | `MapProvider` | `undefined` | 自定义 `@sparknest/map-core` v1.3 `MapProvider` 驱动，便于接入第三方引擎（如 MapLibre / Leaflet）、SSR 或测试替身。 |
| `search` | `MapProps['search']` | `undefined` | `(query, { signal, center })` 异步地点检索函数；缺省回退已加载厂商 JSAPI 内置检索。 |
| `geocoder` | `MapProps['geocoder']` | `undefined` | `(longitude, latitude, { signal })` 异步逆地理函数；缺省回退已加载厂商 JSAPI 内置逆地理。 |
| `search-delay` | `number` | `300` | 搜索输入防抖毫秒数。 |
| `fields` | `readonly MapPoiKey[]` | 全部 9 字段 | 参与读取与提交的 POI 字段集合。 |
| `field-names` | `MapFieldNames` | 同名映射 | 标准 POI 字段到业务对象属性名的映射。 |
| `center` | `[number, number]` | `undefined` | 地图视口中心 `[lng, lat]`（未绑定有效坐标值时作为初始中心，运行期更新时自动平移视口）。 |
| `zoom` | `number` | `15` | 地图视口缩放级别（初始默认 `15`，运行期更新时自动同步缩放）。 |
| `searchable` | `boolean` | `true` | 是否显示内置搜索框；支持直接输入 `"lng,lat"` 坐标定位。 |
| `show-name` | `boolean` | `true` | 是否在悬浮深色胶囊 POI 卡片中展示地点名称。 |
| `controls` | `boolean \| ControlsPluginOptions` | `true` | `@sparknest/map-core/controls` 毛玻璃胶囊控制器配置（默认开启右下角 `locate` 定位 + `zoom` 缩放，支持按需开启 `scale` 比例尺与 `fullscreen` 全屏，组件内部将中立变量 `--sparknest-map-control-*` 桥接至 `--mp-sys-*`；设为 `false` 全部隐藏）。 |
| `show-edit-button` | `boolean` | `false` | 是否显示地址微调编辑按钮。 |
| `show-tips` | `boolean` | `true` | 是否显示顶部选点提示条。 |
| `disabled` | `boolean` | `undefined` | 禁用交互；未设置时继承 `FormItem` / `Form`。 |
| `read-only` | `boolean` | `undefined` | 只读状态；未设置时继承 `FormItem` / `Form`。 |
| `popup-container` | `PopupContainer` | `undefined` | 地址微调浮层挂载容器。 |

### Map Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `(value: MapValue \| null)` | 受控值同步事件。 |
| `change` | `(scopedValue: MapValue \| null, fullValue: MapValue)` | 位置变更通知。 |
| `init` | `(initialValue: MapValue, completedValue: MapValue)` | 地图初始化及初始字段补全完成通知。 |
| `status-change` | `(status: MapStatus)` | 地图引擎状态变化（`idle` / `loading` / `ready` / `error`）。 |
| `search` | `(query: string)` | 搜索词输入变化通知。 |
| `load-error` | `(error: unknown, source: MapLoadErrorSource)` | SDK 加载、搜索、逆地理或定位失败通知。 |
| `click` | `(payload: { lng: number; lat: number })` | 地图点击事件。 |
| `move-end` | `(payload: { lng: number; lat: number })` | 地图拖动结束事件。 |
| `zoom-end` | `(payload: { zoom: number })` | 地图缩放结束事件。 |
| `tiles-loaded` | `()` | 地图瓦片加载完成事件。 |
| `locate` | `(payload: LocateResult)` | 定位成功并居中后触发（自动同步当前 `coordinateType` 并执行逆地理回填）。 |
| `locate-error` | `(error: MapError)` | 定位失败通知（标准 `MapError` 错误码：`LOCATE_PERMISSION_DENIED` / `LOCATE_UNAVAILABLE` / `LOCATE_TIMEOUT` / `LOCATE_UNSUPPORTED`）。 |
| `fullscreen-change` | `(payload: MapFullscreenChangeEvent)` | 地图全屏控件状态切换通知。 |

### Map Methods

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `getMap()` | `CoreMapInstance \| undefined` | 获取底层 `@sparknest/map-core` v1.3 `MapInstance`（直挂 `addMarker` / `addMarkerLayer` / `addPolyline` / `addPolygon` / `addCircle` / `addInfoWindow` / `setCamera` / `fitBounds` / `search` / `resolvePoiDetail` / `reverseGeocode` / `locate` / `use` / `getNativeInstance` 等方法）。 |
| `retry()` | `Promise<void>` | 引擎加载失败后手动重试初始化。 |
| `locate()` | `Promise<void>` | 触发当前位置定位（走可插拔 `locator` 或浏览器 Geolocation）。 |

### MapSelect Props

除继承 `Map` 的数据、视口（`center` / `zoom`）与引擎属性（未显式传入时自动继承 `Map.setPropsDefaults` 默认配置）外，还支持标准表单字段属性：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `ComponentSize` | `'md'` | 控件尺寸：`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`，省略时继承表单。 |
| `variant` | `FieldDecoratorVariant` | `'outline'` | 外观变体：`'outline' \| 'filled' \| 'standard'`，省略时继承 `InputGroup`。 |
| `status` | `SemanticStatus` | `undefined` | 语义状态色，省略时继承 `FormItem` / `Form`。 |
| `placeholder` | `string` | `undefined` | 触发器占位文案。 |
| `clearable` | `boolean` | `false` | 是否允许清空已选位置。 |
| `empty-value` | `MapValue \| null \| (() => MapValue \| null)` | `undefined` | 清空时提交的值；默认将 `fields` 内字段置为 `undefined`，可设为 `null`。 |
| `empty-values` | `readonly unknown[]` | `undefined` | 空值判定列表，优先级高于 `FormItem` / `Form`。 |
| `empty-text` | `string` | `undefined` | 阅读态空值占位文案（默认回退 `'-'`）。 |
| `read-pretty` | `boolean` | `undefined` | 纯阅读展示态，省略时继承表单。 |
| `edit-mode` | `'direct' \| 'popup'` | `'popup'` | 编辑触发模式，省略时继承表单（默认 `popup` 展示无边框参考行与右侧箭头，`direct` 展示表单边框触发器）。 |
| `loading` | `boolean` | `false` | 字段等待态。 |
| `loading-mode` | `'default' \| 'line'` | `'default'` | 字段加载指示样式。 |
| `before-commit` | `CommitGuard<MapValue \| null>` | `undefined` | 弹层确认提交前的异步/同步守卫钩子。 |
| `open` (`v-model:open`) | `boolean` | `undefined` | 受控底部选点弹层开关状态。 |
| `default-open` | `boolean` | `false` | 非受控底部选点弹层初始开关状态。 |
| `popup-container` | `PopupContainer` | `undefined` | 选点底部弹层挂载容器（优先于 `popupProps.popupContainer`）。 |
| `map-style` | `CSSProperties` | `{ height: '56vh' }` | 弹层内地图容器内联样式。 |
| `popup-props` | `MapSelectPopupProps` | `undefined` | 透传给内部 `Popup` 抽屉的外观配置（如 `{ round: true, closeOnClickOverlay: false }`）；`open`、`update:open` 等受控生命周期属性由组件内部接管。 |
| `name` | `string` | `undefined` | 原生隐藏表单域 `name`。 |

### MapSelect Events

继承 `Map Events` 全部事件，并额外提供：

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `update:open` | `(open: boolean)` | 受控底部选点弹层显隐同步事件。 |
| `open-change` | `(open: boolean)` | 底部选点弹层打开/关闭状态变化通知。 |
| `clear` | `()` | 点击清空按钮通知。 |
| `focus` / `blur` | `(event: FocusEvent)` | 触发器聚焦/失焦通知。 |

### MapSelect Slots

| 插槽 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `read` | `(scope: MapSelectReadSlotProps)` | `readPretty` 下的自定义阅读渲染。 |
| `prefix` / `suffix` | — | 触发器前后缀内容。 |
| `clear-icon` / `loading-icon` | — | 自定义清空与加载图标。 |

### MapSelect Methods

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `focus()` / `blur()` | `void` | 聚焦或失焦触发器。 |
| `open()` / `close()` | `void` | 打开或关闭底部选点弹层。 |

## Types

### MapPoiKey & MapValue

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
