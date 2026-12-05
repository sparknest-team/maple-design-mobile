<script setup>
import Appearance from './demos/appearance-lab.vue'
import EnglishAppearance from './demos/en-US/appearance-lab.vue'
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import PlaceholderDemo from './demos/placeholder.vue'
import PlaceholderDemoEn from './demos/en-US/placeholder.vue'
import PlaceholderPathModeDemo from './demos/placeholder-path-mode.vue'
import PlaceholderPathModeDemoEn from './demos/en-US/placeholder-path-mode.vue'
import PlaceholderMultipleDemo from './demos/placeholder-multiple.vue'
import PlaceholderMultipleDemoEn from './demos/en-US/placeholder-multiple.vue'
import CaseSensitiveDemo from './demos/case-sensitive.vue'
import CaseSensitiveDemoEn from './demos/en-US/case-sensitive.vue'
import OpenTriggerTargetDemo from './demos/open-trigger-target.vue'
import OpenTriggerTargetDemoEn from './demos/en-US/open-trigger-target.vue'
import StateLabDemo from './demos/state-lab.vue'
import StateLabDemoEn from './demos/en-US/state-lab.vue'
import PassthroughOptionsDemo from './demos/passthrough-options.vue'
import PassthroughOptionsDemoEn from './demos/en-US/passthrough-options.vue'
import LoadMoreDemo from './demos/load-more.vue'
import LoadMoreDemoEn from './demos/en-US/load-more.vue'
import AsyncDevicesDemo from './demos/async-devices.vue'
import AsyncDevicesDemoEn from './demos/en-US/async-devices.vue'
import PanelReviewDemo from './demos/panel-review.vue'
import PanelReviewDemoEn from './demos/en-US/panel-review.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="selection" data-demo-component="cascader">
    <span lang="zh-CN">选择地区</span><span lang="en-US">Select a region</span>
  </h2>
  <section data-demo="placeholder">
    <app-type>{{ english ? 'Save the full path' : '保存完整路径' }}</app-type>
    <component :is="english ? PlaceholderDemoEn : PlaceholderDemo" />
  </section>
  <section data-demo="placeholder-path-mode">
    <app-type>{{ english ? 'Save the leaf value' : '只保存末级值' }}</app-type>
    <component :is="english ? PlaceholderPathModeDemoEn : PlaceholderPathModeDemo" />
  </section>
  <section data-demo="placeholder-multiple">
    <app-type>{{ english ? 'Multiple selection and confirmation' : '多选与确认' }}</app-type>
    <component :is="english ? PlaceholderMultipleDemoEn : PlaceholderMultipleDemo" />
  </section>
  <h2 class="mobile-demo-group-heading" data-demo-group="search-and-editing">
    <span lang="zh-CN">搜索与编辑</span><span lang="en-US">Search and editing</span>
  </h2>
  <section data-demo="case-sensitive">
    <app-type>{{ english ? 'Search along a path' : '按路径搜索' }}</app-type>
    <component :is="english ? CaseSensitiveDemoEn : CaseSensitiveDemo" />
  </section>
  <section data-demo="open-trigger-target">
    <app-type>{{ english ? 'Open from the icon' : '只从图标展开' }}</app-type>
    <component :is="english ? OpenTriggerTargetDemoEn : OpenTriggerTargetDemo" />
  </section>
  <section data-demo="state-lab">
    <app-type>{{ english ? 'Disabled, read-only and error states' : '禁用、只读与错误状态' }}</app-type>
    <component :is="english ? StateLabDemoEn : StateLabDemo" />
  </section>
  <section data-demo="passthrough-options">
    <app-type>{{ english ? 'Position the popup' : '控制弹层的位置' }}</app-type>
    <component :is="english ? PassthroughOptionsDemoEn : PassthroughOptionsDemo" />
  </section>
  <h2 class="mobile-demo-group-heading" data-demo-group="async-and-panel">
    <span lang="zh-CN">异步数据与独立面板</span><span lang="en-US">Async data and standalone panels</span>
  </h2>
  <section data-demo="load-more">
    <app-type>{{ english ? 'Load children on demand' : '按需加载下一级' }}</app-type>
    <component :is="english ? LoadMoreDemoEn : LoadMoreDemo" />
  </section>
  <section data-demo="async-devices">
    <app-type>{{ english ? 'Display device names for saved IDs' : '用已保存的 ID 显示设备名称' }}</app-type>
    <component :is="english ? AsyncDevicesDemoEn : AsyncDevicesDemo" />
  </section>
  <section data-demo="panel-review">
    <app-type>{{ english ? 'Standalone selection panel' : '独立选择面板' }}</app-type>
    <component :is="english ? PanelReviewDemoEn : PanelReviewDemo" />
  </section>
  <section data-demo="appearance-lab">
    <app-type>{{ english ? 'Field appearance' : '字段外观' }}</app-type>
    <component :is="english ? EnglishAppearance : Appearance" />
  </section>
</template>
