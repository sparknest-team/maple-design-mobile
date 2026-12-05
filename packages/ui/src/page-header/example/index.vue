<script setup>
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import BasicUsageDemo from './demos/basic-usage.vue'
import BasicUsageDemoEnglish from './demos/basic-usage.en-US.vue'
import CompleteDemo from './demos/complete.vue'
import CompleteDemoEnglish from './demos/complete.en-US.vue'
import ContentSurfaceComparison from './demos/surface-comparison.vue'
import ContentSurfaceComparisonEnglish from './demos/surface-comparison.en-US.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="page-header">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic-usage">
    <app-type>{{ english ? 'Basic usage' : '基础用法' }}</app-type>
    <component :is="english ? BasicUsageDemoEnglish : BasicUsageDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="surface-comparison">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">面包屑与透明表面</span><span lang="en-US">Breadcrumbs and transparent surfaces</span>
    </h3>
    <component :is="english ? ContentSurfaceComparisonEnglish : ContentSurfaceComparison" />
  </section>

  <section data-demo="complete">
    <app-type>{{ english ? 'Complete structure' : '完整结构' }}</app-type>
    <component :is="english ? CompleteDemoEnglish : CompleteDemo" />
  </section>
</template>
