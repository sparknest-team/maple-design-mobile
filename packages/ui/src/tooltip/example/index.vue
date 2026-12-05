<script setup>
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import OrganizedAppearanceLab from './demos/appearance-lab.vue'
import OrganizedAppearanceLabEnglish from './demos/appearance-lab.en-US.vue'
import BasicUsageDemo from './demos/basic-usage.vue'
import BasicUsageDemoEnglish from './demos/basic-usage.en-US.vue'
import ContentSlotDemo from './demos/content-slot.vue'
import ContentSlotDemoEnglish from './demos/content-slot.en-US.vue'
import CustomColorDemo from './demos/custom-color.vue'
import CustomColorDemoEnglish from './demos/custom-color.en-US.vue'
import DisabledDemo from './demos/disabled.vue'
import DisabledDemoEnglish from './demos/disabled.en-US.vue'
import EventsDemo from './demos/events.vue'
import EventsDemoEnglish from './demos/events.en-US.vue'
import OffsetDemo from './demos/offset.vue'
import OffsetDemoEnglish from './demos/offset.en-US.vue'
import PlacementDemo from './demos/placement.vue'
import TriggerDemo from './demos/trigger.vue'
import TriggerDemoEnglish from './demos/trigger.en-US.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="tooltip">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic-usage">
    <app-type>{{ english ? 'Basic usage' : '基本使用' }}</app-type>
    <component :is="english ? BasicUsageDemoEnglish : BasicUsageDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-states">
    <span lang="zh-CN">外观与状态</span>
    <span lang="en-US">Appearance and states</span>
  </h2>

  <section data-demo="custom-color">
    <app-type>{{ english ? 'Content, status and color' : '内容、主题与颜色' }}</app-type>
    <component :is="english ? CustomColorDemoEnglish : CustomColorDemo" />
  </section>

  <section data-demo="appearance-lab">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">外观配置对比</span><span lang="en-US">Appearance configuration comparison</span>
    </h3>
    <component :is="english ? OrganizedAppearanceLabEnglish : OrganizedAppearanceLab" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="layout-and-arrangement">
    <span lang="zh-CN">布局与排列</span>
    <span lang="en-US">Layout and arrangement</span>
  </h2>

  <section data-demo="placement">
    <app-type>{{ english ? 'Placement, offset and trigger' : '位置、偏移与触发' }}</app-type>
    <PlacementDemo />
  </section>

  <section data-demo="offset">
    <app-type>{{ english ? 'Placement, offset and trigger' : '位置、偏移与触发' }}</app-type>
    <component :is="english ? OffsetDemoEnglish : OffsetDemo" />
  </section>

  <section data-demo="trigger">
    <app-type>{{ english ? 'Placement, offset and trigger' : '位置、偏移与触发' }}</app-type>
    <component :is="english ? TriggerDemoEnglish : TriggerDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="content-slot">
    <app-type>{{ english ? 'Content, status and color' : '内容、主题与颜色' }}</app-type>
    <component :is="english ? ContentSlotDemoEnglish : ContentSlotDemo" />
  </section>

  <section data-demo="events">
    <app-type>{{ english ? 'Events and disabled state' : '事件与禁用' }}</app-type>
    <component :is="english ? EventsDemoEnglish : EventsDemo" />
  </section>

  <section data-demo="disabled">
    <app-type>{{ english ? 'Events and disabled state' : '事件与禁用' }}</app-type>
    <component :is="english ? DisabledDemoEnglish : DisabledDemo" />
  </section>
</template>
