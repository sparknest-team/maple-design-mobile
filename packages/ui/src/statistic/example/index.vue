<script setup>
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import AnimationDemo from './demos/animation.vue'
import AnimationDemoEnglish from './demos/animation.en-US.vue'
import BasicUsageDemo from './demos/basic-usage.vue'
import BasicUsageDemoEnglish from './demos/basic-usage.en-US.vue'
import CountdownDemo from './demos/countdown.vue'
import CountdownDemoEnglish from './demos/countdown.en-US.vue'
import CustomValueDemo from './demos/custom-value.vue'
import CustomValueDemoEnglish from './demos/custom-value.en-US.vue'
import ExtraDemo from './demos/extra.vue'
import ExtraDemoEnglish from './demos/extra.en-US.vue'
import PrefixSuffixDemo from './demos/prefix-suffix.vue'
import PrefixSuffixDemoEnglish from './demos/prefix-suffix.en-US.vue'
import TabularNumsDemo from './demos/tabular-nums.vue'
import TabularNumsDemoEnglish from './demos/tabular-nums.en-US.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="statistic">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic-usage">
    <app-type>{{ english ? 'Basic Usage' : '基本使用' }}</app-type>
    <component :is="english ? BasicUsageDemoEnglish : BasicUsageDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="tabular-nums">
    <app-type>{{ english ? 'Tabular Numbers' : '等宽数字' }}</app-type>
    <component :is="english ? TabularNumsDemoEnglish : TabularNumsDemo" />
  </section>

  <section data-demo="extra">
    <app-type>{{ english ? 'Extra' : '额外信息' }}</app-type>
    <component :is="english ? ExtraDemoEnglish : ExtraDemo" />
  </section>

  <section data-demo="animation">
    <app-type>{{ english ? 'Animation' : '数值动画' }}</app-type>
    <component :is="english ? AnimationDemoEnglish : AnimationDemo" />
  </section>

  <section data-demo="countdown">
    <app-type>{{ english ? 'Countdown' : '倒计时' }}</app-type>
    <component :is="english ? CountdownDemoEnglish : CountdownDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="customization-and-slots">
    <span lang="zh-CN">自定义与插槽</span>
    <span lang="en-US">Customization and slots</span>
  </h2>

  <section data-demo="prefix-suffix">
    <app-type>{{ english ? 'Prefix / Suffix' : '前缀 / 后缀' }}</app-type>
    <component :is="english ? PrefixSuffixDemoEnglish : PrefixSuffixDemo" />
  </section>

  <section data-demo="custom-value">
    <app-type>{{ english ? 'Custom Value' : '自定义数值' }}</app-type>
    <component :is="english ? CustomValueDemoEnglish : CustomValueDemo" />
  </section>
</template>
