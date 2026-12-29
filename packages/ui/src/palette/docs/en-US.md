# Palette

Maple theme color scales are exposed as standard CSS color variables with the `--mp-*` prefix (isomorphic with `--c-*` on Cedar).
This page documents raw 1–10 scales only; semantic text, fill, border, and surface usages live on [Color Utilities](/en-US/guide/style/color/) and [Design Tokens](/en-US/guide/design-tokens/).

Dark mode automatically inverts palette steps under `:root[maple-theme=dark]` or `<mp-theme-provider>`.

### Color scales (1–10)

Each variable resolves to a complete CSS color value (not raw RGB channels) and can be used directly on `background`, `color`, `border-color`, or mixed via `color-mix()`:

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
    <h2>Color scales 1–10</h2>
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

## Basic examples

### Basic usage

```demo
../example/basic.en-US.vue
```
