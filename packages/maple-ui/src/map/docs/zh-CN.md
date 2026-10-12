# MapSelect 地图选点

移动端地图选点表单器：底部弹层（BottomSheet）+ 搜索建议 + 逆地理回填 + 字段别名映射。引擎基于 `@nexivo/map-core`（多厂商适配）。

## 厂商与 key 配置

```demo
../example/demos/config.vue
```

## 基础用法

通过 `v-model` 绑定选点结果（纯 emit，标准受控）。点击输入框打开底部弹层。

```demo
../example/demos/basic.vue
```

## 字段别名映射

`value-key-alias` 把 POI 字段映射为业务字段名，`value-key-scope` 指定参与同步的子集。

```demo
../example/demos/alias.vue
```

## 事件监听

```demo
../example/demos/events.vue
```

## 表单状态

```demo
../example/demos/form-state.vue
```

## API

### Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model | 所选位置信息（纯 emit） | `Object` | - |
| vendor | 地图厂商 | `'amap'\|'qqmap'\|'google'\|'bmapgl'` | `'amap'` |
| map-key | 厂商 JSAPI key | `string` | 内置 key |
| security-js-code | 高德安全密钥 | `string` | - |
| search | 搜索配置 | `MapSearchConfig` | - |
| geocoder | 逆地理配置 | `MapGeocoderConfig` | - |
| value-key-alias | 字段别名映射 | `Object` | 默认同名 |
| value-key-scope | 参与同步的字段子集 | `PoiKey[]` | 全部 9 字段 |
| default-value | 默认中心点 | `Object` | - |
| disabled | 禁用 | `boolean` | `false` |
| clearable | 可清空 | `boolean` | `false` |
| map-style | 弹层内地图样式 | `object` | `{ height: '60vh' }` |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| change | 地址变化时触发 | `(value, innerValue)` |
| init | 地图初始化完成 | `(value, fixedValue)` |
| geocoding | 逆地理解析中 | - |
| geocoded | 逆地理解析完成 | - |
| clear | 点击清空 | - |
