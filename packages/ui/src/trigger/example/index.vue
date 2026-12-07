<script setup lang="ts">
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import BasicDemo from './demos/basic.vue'
import BasicDemoEnglish from './demos/basic.en-US.vue'
import ControlledDemo from './demos/controlled.vue'
import ControlledDemoEnglish from './demos/controlled.en-US.vue'
import PlacementDemo from './demos/placement.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="trigger">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic">
    <app-type>{{ english ? 'Basic usage' : '基础用法' }}</app-type>
    <component :is="english ? BasicDemoEnglish : BasicDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="layout-and-arrangement">
    <span lang="zh-CN">布局与排列</span>
    <span lang="en-US">Layout and arrangement</span>
  </h2>

  <section data-demo="placement">
    <app-type>{{ english ? 'Placement and arrow' : '方位与箭头' }}</app-type>
    <PlacementDemo />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="interaction-and-control">
    <span lang="zh-CN">交互与控制</span>
    <span lang="en-US">Interaction and control</span>
  </h2>

  <section data-demo="controlled">
    <app-type>{{ english ? 'Controlled state and offset' : '受控状态与偏移' }}</app-type>
    <component :is="english ? ControlledDemoEnglish : ControlledDemo" />
  </section>
</template>
