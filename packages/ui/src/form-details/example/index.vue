<script setup>
import { demoEnglish } from '@maple-design/cli-vue/demo-language'
import BasicDemo from './demos/basic.vue'
import BasicDemoEnglish from './demos/basic.en-US.vue'
import ExtraDemo from './demos/extra-slot.vue'
import ExtraDemoEnglish from './demos/extra-slot.en-US.vue'
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="form-details">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic"><component :is="demoEnglish ? BasicDemoEnglish : BasicDemo" /></section>

  <h2 class="mobile-demo-group-heading" data-demo-group="customization-and-slots">
    <span lang="zh-CN">自定义与插槽</span>
    <span lang="en-US">Customization and slots</span>
  </h2>

  <section data-demo="extra-slot"><component :is="demoEnglish ? ExtraDemoEnglish : ExtraDemo" /></section>
</template>
