<script setup>
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import OrganizedAppearanceLab from './demos/appearance-lab.vue'
import OrganizedAppearanceLabEn from './demos/appearance-lab.en-US.vue'
import ComponentCallDemo from './demos/component-call.vue'
import ComponentCallDemoEnglish from './demos/component-call.en-US.vue'
import FunctionCallDemo from './demos/function-call.vue'
import FunctionCallDemoEnglish from './demos/function-call.en-US.vue'
import TypeDemo from './demos/type.vue'
import TypeDemoEnglish from './demos/type.en-US.vue'
import VariantDemo from './demos/variant.vue'
import VariantDemoEn from './demos/variant.en-US.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="message">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="function-call">
    <app-type>{{ english ? 'Function Calls' : '函数调用' }}</app-type>
    <component :is="english ? FunctionCallDemoEnglish : FunctionCallDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-states">
    <span lang="zh-CN">外观与状态</span>
    <span lang="en-US">Appearance and states</span>
  </h2>

  <section data-demo="type">
    <app-type>{{ english ? 'Statuses' : '消息状态' }}</app-type>
    <component :is="english ? TypeDemoEnglish : TypeDemo" />
  </section>

  <section data-demo="variant">
    <app-type>{{ english ? 'Component Usage' : '组件调用' }}</app-type>
    <component :is="english ? VariantDemoEn : VariantDemo" />
  </section>

  <section data-demo="appearance-lab">
    <app-type>{{ english ? 'Appearance combinations' : '外观组合' }}</app-type>
    <component :is="english ? OrganizedAppearanceLabEn : OrganizedAppearanceLab" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="component-call">
    <app-type>{{ english ? 'Component Usage' : '组件调用' }}</app-type>
    <component :is="english ? ComponentCallDemoEnglish : ComponentCallDemo" />
  </section>
</template>
