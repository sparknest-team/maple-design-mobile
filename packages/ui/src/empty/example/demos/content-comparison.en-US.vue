<script setup lang="ts">
import { proxyRefs as demoProxyRefs, ref } from 'vue'

const scene1 = demoProxyRefs(
  (() => {
    const attempts = ref(0)
    return { attempts }
  })(),
)
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="extra-slot">
      <h4>Extra Action</h4>
      <mp-empty :description="scene1.attempts ? 'No data. Local refresh completed.' : 'No data, please reload'">
        <template #extra>
          <mp-button status="primary" @click="scene1.attempts++">Reload</mp-button>
          <p aria-live="polite">Local refresh attempts: {{ scene1.attempts }}</p>
        </template>
      </mp-empty>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="custom-image">
      <h4>Custom Image and Copy</h4>
      <mp-space direction="column" :size="24">
        <mp-empty>
          <template #image>
            <m-icon-alert-circle />
          </template>
          No data, please reload!!
        </mp-empty>
        <mp-empty image-url="/cat.jpg" alt="Empty state image" description="Custom image and text" />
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
</style>
