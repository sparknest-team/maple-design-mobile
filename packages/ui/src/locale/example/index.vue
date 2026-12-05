<script setup>
import { demoEnglish } from '@maple-design/cli-vue/demo-language'
import BasicDemo from '../../locale-provider/example/demos/basic.vue'
import BasicDemoEnglish from '../../locale-provider/example/demos/basic.en-US.vue'
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="locale">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic"><component :is="demoEnglish ? BasicDemoEnglish : BasicDemo" /></section>
</template>
