<script setup lang="ts">
import { proxyRefs as demoProxyRefs } from 'vue'

const scene1 = demoProxyRefs(
  (() => {
    const numericSizes = [24, 32, 40, 48, 64] as const

    const labels = { 24: 'A', 32: 'B', 40: 'C', 48: 'D', 64: 'E' } as const

    const imageSizes = [28, 36, 48, 64, 78] as const

    const cssSizes = ['3rem', '2.5em', '48px'] as const
    return { numericSizes, labels, imageSizes, cssSizes }
  })(),
)
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="size">
      <h4>Size</h4>
      <mp-space direction="column" :size="20">
        <mp-space align="flex-end" :size="16" wrap>
          <mp-space v-for="size in scene1.numericSizes" :key="size" direction="column" align="center" :size="8">
            <mp-avatar :size="size">{{ scene1.labels[size] }}</mp-avatar>
            <span class="label">{{ size }}px</span>
          </mp-space>
        </mp-space>

        <mp-space align="flex-end" :size="16" wrap>
          <mp-space v-for="size in scene1.imageSizes" :key="size" direction="column" align="center" :size="8">
            <mp-avatar image-url="/cat.jpg" :alt="`${size}px`" :size="size" />
            <span class="label">{{ size }}px</span>
          </mp-space>
        </mp-space>

        <mp-space align="flex-end" :size="16" wrap>
          <mp-space v-for="size in scene1.cssSizes" :key="size" direction="column" align="center" :size="8">
            <mp-avatar :size="size">Aa</mp-avatar>
            <span class="label">{{ size }}</span>
          </mp-space>
        </mp-space>
      </mp-space>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="shape">
      <h4>Shape</h4>
      <mp-space align="flex-end" :size="16" wrap>
        <mp-space direction="column" align="center" :size="8">
          <mp-avatar>Circle</mp-avatar>
          <span class="label">circle</span>
        </mp-space>
        <mp-space direction="column" align="center" :size="8">
          <mp-avatar shape="square">square</mp-avatar>
          <span class="label">square</span>
        </mp-space>
        <mp-space direction="column" align="center" :size="8">
          <mp-avatar image-url="/cat.jpg" alt="Circular image" />
          <span class="label">circle · image</span>
        </mp-space>
        <mp-space direction="column" align="center" :size="8">
          <mp-avatar image-url="/cat.jpg" alt="Square image" shape="square" />
          <span class="label">square · image</span>
        </mp-space>
      </mp-space>
    </section>
  </div>
</template>

<style scoped lang="less">
.demo-comparison {
  display: grid;
  gap: 24px;
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case {
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case > h4 {
  margin: 0 0 12px;
  font-size: 14px;
}

.demo-comparison-case--1 {
  .label {
    color: var(--mp-sys-color-content-tertiary);
    font-size: var(--mp-font-size-sm);
  }
}
.demo-comparison-case--2 {
  .label {
    color: var(--mp-sys-color-content-tertiary);
    font-size: var(--mp-font-size-sm);
  }
}
</style>
