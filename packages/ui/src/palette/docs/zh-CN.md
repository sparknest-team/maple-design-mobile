# 色板 Palette

Maple 主题色阶以标准 CSS 颜色变量形式提供，前缀统一为 `--mp-*`（与 Cedar 的 `--c-*` 同构）。
本页仅展示原始色阶；文字、填充、边框与表面背景等语义用法统一放在 [颜色工具类](/zh-CN/guide/style/color/) 与 [设计变量](/zh-CN/guide/design-tokens/)。

暗色模式下色阶会随 `:root[maple-theme=dark]` 或 `<mp-theme-provider>` 自动翻转映射。

### 引入

主题色阶变量随组件样式、内置工具类入口（`@maple-design/ui-vue/utilities/style`）或全量样式自动加载：

```ts
// playground-ignore
import '@maple-design/ui-vue/style'
```

### 功能色阶（1–10）

每个色阶变量均保存完整的 CSS 颜色值（非裸 RGB 通道），可直接用于 `background`、`color`、`border-color` 或配合 `color-mix()` 计算半透明态：

```vue
<script setup>
const hues = [
  { name: 'primary', label: 'Primary' },
  { name: 'success', label: 'Success' },
  { name: 'warning', label: 'Warning' },
  { name: 'danger', label: 'Danger' },
  { name: 'info', label: 'Info' },
  { name: 'gray', label: 'Gray' },
]
const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
</script>

<template>
  <div class="palette-demo">
    <h2>色阶 1–10</h2>
    <div v-for="hue in hues" :key="hue.name" class="hue-block">
      <div class="hue-label">{{ hue.label }}</div>
      <div class="swatch-grid">
        <div
          v-for="step in steps"
          :key="`${hue.name}-${step}`"
          class="swatch"
          :style="{ background: `var(--mp-${hue.name}-${step})` }"
        >
          {{ step }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.palette-demo { width: 100%; padding: 16px; }
.hue-block { margin-bottom: 20px; overflow: hidden; border-radius: 8px; }
.hue-label { padding: 10px 12px; color: var(--mp-sys-color-content-secondary); }
.swatch-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); }
.swatch { display: flex; align-items: center; justify-content: center; height: 48px; color: #fff; }
</style>
```

## 基础示例

### 基础用法

```demo
../example/basic.vue
```
