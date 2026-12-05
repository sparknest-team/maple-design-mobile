<script setup>
import { demoEnglish } from '@maple-design/cli-vue/demo-language'
import BasicDemo from './demos/basic.vue'
import BasicDemoEnglish from './demos/basic.en-US.vue'
import LocalThemeDemo from './demos/local-theme.vue'
import LocalThemeDemoEnglish from './demos/local-theme.en-US.vue'
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="theme-provider">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic">
    <component :is="demoEnglish ? BasicDemoEnglish : BasicDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="local-themes">
    <span lang="zh-CN">局部主题</span>
    <span lang="en-US">Local themes</span>
  </h2>

  <section data-demo="local-theme"><component :is="demoEnglish ? LocalThemeDemoEnglish : LocalThemeDemo" /></section>
</template>
