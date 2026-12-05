<script setup lang="ts">
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import OrganizedAppearanceLab from './demos/appearance-lab.vue'
import OrganizedAppearanceLabEnglish from './demos/appearance-lab.en-US.vue'
import DemoBasic from './demos/basic.vue'
import DemoBasicEnglish from './demos/basic.en-US.vue'
import DemoControlled from './demos/controlled.vue'
import DemoControlledEnglish from './demos/controlled.en-US.vue'
import DemoCustomStyle from './demos/custom-style.vue'
import DemoCustomStyleEnglish from './demos/custom-style.en-US.vue'
import DemoEditable from './demos/editable.vue'
import DemoEditableEnglish from './demos/editable.en-US.vue'
import DemoIconsAndSlots from './demos/icons-and-slots.vue'
import DemoIconsAndSlotsEnglish from './demos/icons-and-slots.en-US.vue'
import DemoLazyLoad from './demos/lazy-load.vue'
import DemoLazyLoadEnglish from './demos/lazy-load.en-US.vue'
import DemoNavContent from './demos/nav-content.vue'
import DemoNavContentEnglish from './demos/nav-content.en-US.vue'
import OrganizedNavsReview from './demos/navs-review.vue'
import OrganizedNavsReviewEnglish from './demos/navs-review.en-US.vue'
import DemoPosition from './demos/position.vue'
import DemoPositionEnglish from './demos/position.en-US.vue'
import DemoScrollable from './demos/scrollable.vue'
import DemoScrollableEnglish from './demos/scrollable.en-US.vue'
import DemoVariants from './demos/variants.vue'
import DemoVariantsEnglish from './demos/variants.en-US.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="tabs">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic">
    <app-type>{{ english ? 'Simplest usage' : '最简单用法' }}</app-type>
    <component :is="english ? DemoBasicEnglish : DemoBasic" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-states">
    <span lang="zh-CN">外观与状态</span>
    <span lang="en-US">Appearance and states</span>
  </h2>

  <section data-demo="appearance-lab">
    <app-type>{{ english ? 'Appearance combinations' : '外观组合' }}</app-type>
    <component :is="english ? OrganizedAppearanceLabEnglish : OrganizedAppearanceLab" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-direction">
    <span lang="zh-CN">外观与方向</span>
    <span lang="en-US">Appearance and direction</span>
  </h2>

  <section data-demo="variants">
    <app-type>{{ english ? 'Visual variants' : '样式变体' }}</app-type>
    <component :is="english ? DemoVariantsEnglish : DemoVariants" />
  </section>

  <section data-demo="position">
    <app-type>{{ english ? 'Orientation and indicator position' : '方向与指示器位置' }}</app-type>
    <component :is="english ? DemoPositionEnglish : DemoPosition" />
  </section>

  <section data-demo="icons-and-slots">
    <app-type>{{ english ? 'Icons and navigation slots' : '图标与导航插槽' }}</app-type>
    <component :is="english ? DemoIconsAndSlotsEnglish : DemoIconsAndSlots" />
  </section>

  <section data-demo="custom-style">
    <app-type>{{ english ? 'Custom internal styles' : '类型' }}</app-type>
    <component :is="english ? DemoCustomStyleEnglish : DemoCustomStyle" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="navigation-and-content-composition">
    <span lang="zh-CN">导航与内容组合</span>
    <span lang="en-US">Navigation and content composition</span>
  </h2>

  <section data-demo="nav-content">
    <app-type>{{ english ? 'Navigation only' : '仅导航' }}</app-type>
    <component :is="english ? DemoNavContentEnglish : DemoNavContent" />
  </section>

  <section data-demo="navs-review">
    <app-type>{{ english ? 'Navigation only' : '仅导航' }}</app-type>
    <component :is="english ? OrganizedNavsReviewEnglish : OrganizedNavsReview" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="scrollable">
    <app-type>{{ english ? 'Scrollable navigation and swiping' : '横向滚动与手势切换' }}</app-type>
    <component :is="english ? DemoScrollableEnglish : DemoScrollable" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="interaction-and-dynamic-tabs">
    <span lang="zh-CN">交互与动态标签</span>
    <span lang="en-US">Interaction and dynamic tabs</span>
  </h2>

  <section data-demo="lazy-load">
    <app-type>{{ english ? 'Lazy mounting' : '按需挂载内容' }}</app-type>
    <component :is="english ? DemoLazyLoadEnglish : DemoLazyLoad" />
  </section>

  <section data-demo="editable">
    <app-type>{{ english ? 'Editable tabs' : '动态增删标签' }}</app-type>
    <component :is="english ? DemoEditableEnglish : DemoEditable" />
  </section>

  <section data-demo="controlled">
    <app-type>{{ english ? 'Controlled switching' : '受控切换' }}</app-type>
    <component :is="english ? DemoControlledEnglish : DemoControlled" />
  </section>
</template>
