<script setup>
import { AppType, currentTheme, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import OrganizedAppearanceLab from './demos/appearance-lab.vue'
import OrganizedAppearanceLabEnglish from './demos/appearance-lab.en-US.vue'
import BasicUsageDemo from './demos/basic-usage.vue'
import CustomStyleDemo from './demos/custom-style.vue'
import BasicUsageDemoEn from './demos/en-US/basic-usage.vue'
import CustomStyleDemoEn from './demos/en-US/custom-style.vue'
import SessionLifecycleDemo from './demos/session-lifecycle.vue'
import SessionLifecycleDemoEnglish from './demos/session-lifecycle.en-US.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="signature">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic-usage">
    <app-type>{{ english ? 'Basic Usage' : '基本使用' }}</app-type>
    <component :is="english ? BasicUsageDemoEn : BasicUsageDemo" :key="currentTheme" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-states">
    <span lang="zh-CN">外观与状态</span>
    <span lang="en-US">Appearance and states</span>
  </h2>

  <section data-demo="appearance-lab">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">外观配置对比</span><span lang="en-US">Appearance configuration comparison</span>
    </h3>
    <component :is="english ? OrganizedAppearanceLabEnglish : OrganizedAppearanceLab" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="customization-and-slots">
    <span lang="zh-CN">自定义与插槽</span>
    <span lang="en-US">Customization and slots</span>
  </h2>

  <section data-demo="custom-style">
    <app-type>{{ english ? 'Custom Style' : '自定义样式' }}</app-type>
    <component :is="english ? CustomStyleDemoEn : CustomStyleDemo" :key="currentTheme" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="drawing-sessions">
    <span lang="zh-CN">书写会话</span>
    <span lang="en-US">Drawing sessions</span>
  </h2>

  <section data-demo="session-lifecycle">
    <app-type>{{ english ? 'Writing session cancellation' : '书写会话取消' }}</app-type>
    <component :is="english ? SessionLifecycleDemoEnglish : SessionLifecycleDemo" />
  </section>
</template>
