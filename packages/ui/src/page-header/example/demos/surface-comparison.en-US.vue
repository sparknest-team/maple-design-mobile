<script setup lang="ts">
import { proxyRefs as demoProxyRefs } from 'vue'
import { Message } from '@maple-design/ui-vue'

const scene2 = demoProxyRefs(
  (() => {
    const handleAction = () => Message.success('Followed projects')
    return { handleAction }
  })(),
)
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="breadcrumb">
      <h4>Content above the heading</h4>
      <mp-card variant="outline" size="sm">
        <mp-page-header>
          <template #header>
            <mp-breadcrumb>
              <mp-breadcrumb-item>Workspace</mp-breadcrumb-item>
              <mp-breadcrumb-item>Project</mp-breadcrumb-item>
              <mp-breadcrumb-item>Design system</mp-breadcrumb-item>
            </mp-breadcrumb>
          </template>
          <template #title>
            <mp-space direction="column" :size="0">
              <span>Design system</span>
              <small>Project overview</small>
            </mp-space>
          </template>
        </mp-page-header>
      </mp-card>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="transparent">
      <h4>Transparent background</h4>
      <mp-card variant="tonal" size="sm">
        <mp-page-header>
          <template #title>
            <mp-space direction="column" :size="0">
              <span>Design system</span>
              <small>Project overview</small>
            </mp-space>
          </template>
          <template #extra><mp-button @click="scene2.handleAction">Follow</mp-button></template>
          <span>The transparent header blends into the background.</span>
        </mp-page-header>
      </mp-card>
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
