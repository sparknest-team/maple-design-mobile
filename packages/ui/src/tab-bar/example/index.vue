<script setup>
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import AsyncChangeDemo from './demos/async-change.vue'
import AsyncChangeDemoEnglish from './demos/async-change.en-US.vue'
import BasicUsageDemo from './demos/basic-usage.vue'
import BasicUsageDemoEnglish from './demos/basic-usage.en-US.vue'
import CustomColorDemo from './demos/custom-color.vue'
import CustomColorDemoEnglish from './demos/custom-color.en-US.vue'
import CustomLabelDemo from './demos/custom-label.vue'
import CustomLabelDemoEnglish from './demos/custom-label.en-US.vue'
import ContentEventComparison from './demos/event-comparison.vue'
import ContentEventComparisonEnglish from './demos/event-comparison.en-US.vue'
import FabDemo from './demos/fab.vue'
import FabDemoEnglish from './demos/fab.en-US.vue'
import ExplicitLoadingDemo from './demos/loading.vue'
import ExplicitLoadingDemoEnglish from './demos/loading.en-US.vue'
import MatchByNameDemo from './demos/match-by-name.vue'
import MatchByNameDemoEnglish from './demos/match-by-name.en-US.vue'
import ShowBadgeDemo from './demos/show-badge.vue'
import ShowBadgeDemoEnglish from './demos/show-badge.en-US.vue'
import StableKeyDemo from './demos/stable-key.vue'
import StableKeyDemoEnglish from './demos/stable-key.en-US.vue'
import UncontrolledDemo from './demos/uncontrolled.vue'
import UncontrolledDemoEnglish from './demos/uncontrolled.en-US.vue'
import VariantDemo from './demos/variant.vue'
import VariantDemoEnglish from './demos/variant.en-US.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="tab-bar">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic-usage">
    <app-type>{{ english ? 'Basic Usage' : '基本使用' }}</app-type>
    <component :is="english ? BasicUsageDemoEnglish : BasicUsageDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-content">
    <span lang="zh-CN">外观与内容</span>
    <span lang="en-US">Appearance and content</span>
  </h2>

  <section data-demo="variant">
    <app-type>{{ english ? 'Pill indicator' : '胶囊指示器' }}</app-type>
    <component :is="english ? VariantDemoEnglish : VariantDemo" />
  </section>

  <section data-demo="show-badge">
    <app-type>{{ english ? 'Show Badge' : '徽标提示' }}</app-type>
    <component :is="english ? ShowBadgeDemoEnglish : ShowBadgeDemo" />
  </section>

  <section data-demo="custom-color">
    <app-type>{{ english ? 'Custom Color' : '自定义颜色' }}</app-type>
    <component :is="english ? CustomColorDemoEnglish : CustomColorDemo" />
  </section>

  <section data-demo="fab">
    <app-type>{{ english ? 'Fab' : '悬浮按钮' }}</app-type>
    <component :is="english ? FabDemoEnglish : FabDemo" />
  </section>

  <section data-demo="custom-label">
    <app-type>{{ english ? 'Custom selected label' : '自定义选中标签' }}</app-type>
    <component :is="english ? CustomLabelDemoEnglish : CustomLabelDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="value-model-and-interaction">
    <span lang="zh-CN">值模型与交互</span>
    <span lang="en-US">Value model and interaction</span>
  </h2>

  <section data-demo="match-by-name">
    <app-type>{{ english ? 'Match By Name' : '通过名称匹配' }}</app-type>
    <component :is="english ? MatchByNameDemoEnglish : MatchByNameDemo" />
  </section>

  <section data-demo="event-comparison">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">点击与值变更事件</span><span lang="en-US">Click and value-change events</span>
    </h3>
    <component :is="english ? ContentEventComparisonEnglish : ContentEventComparison" />
  </section>

  <section data-demo="uncontrolled">
    <app-type>{{ english ? 'Uncontrolled selection' : '非受控初始选中' }}</app-type>
    <component :is="english ? UncontrolledDemoEnglish : UncontrolledDemo" />
  </section>

  <section data-demo="stable-key">
    <app-type>{{ english ? 'Stable keys and selection' : '稳定 key 与选中保持' }}</app-type>
    <component :is="english ? StableKeyDemoEnglish : StableKeyDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="async-navigation">
    <span lang="zh-CN">异步切换</span>
    <span lang="en-US">Async navigation</span>
  </h2>

  <section data-demo="async-change">
    <app-type>{{ english ? 'Async selection guards' : '异步切换与拦截' }}</app-type>
    <component :is="english ? AsyncChangeDemoEnglish : AsyncChangeDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="loading-and-waiting">
    <span lang="zh-CN">加载与等待</span>
    <span lang="en-US">Loading and waiting</span>
  </h2>

  <section data-demo="loading">
    <h3>受控加载 / Controlled loading</h3>
    <component :is="english ? ExplicitLoadingDemoEnglish : ExplicitLoadingDemo" />
  </section>
</template>
