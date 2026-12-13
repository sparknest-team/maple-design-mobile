<script setup>
import { demoEnglish } from '@maple-design/cli-vue/demo-language'
import OrganizedAppearanceLab from './demos/appearance-lab.vue'
import OrganizedAppearanceLabEnglish from './demos/appearance-lab.en-US.vue'
import { AppType } from '@maple-design/cli-vue/client'
import DemoAppearance from './demos/appearance-state-comparison.vue'
import DemoAppearanceEnglish from './demos/appearance-state-comparison.en-US.vue'
import Demo3 from './demos/async-fallback-restore.vue'
import Demo3English from './demos/async-fallback-restore.en-US.vue'
import Demo0 from './demos/basic.vue'
import Demo2 from './demos/fallback-option.vue'
import Demo2English from './demos/fallback-option.en-US.vue'
import DemoFormatLabel from './demos/format-label.vue'
import DemoFormatLabelEnglish from './demos/format-label.en-US.vue'
import Demo1 from './demos/link-title.vue'
import Demo1English from './demos/link-title.en-US.vue'
import Demo5 from './demos/loading.vue'
import Demo5English from './demos/loading.en-US.vue'
import Demo4 from './demos/max.vue'
import DemoSearch from './demos/search-options.vue'
import DemoSearchEnglish from './demos/search-options.en-US.vue'
</script>
<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="input-tag">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic">
    <app-type>basic</app-type>
    <Demo0 />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-states">
    <span lang="zh-CN">外观与状态</span>
    <span lang="en-US">Appearance and states</span>
  </h2>

  <section data-demo="appearance-lab">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">外观配置对比</span><span lang="en-US">Appearance configuration comparison</span>
    </h3>
    <component :is="demoEnglish ? OrganizedAppearanceLabEnglish : OrganizedAppearanceLab" />
  </section>

  <section data-demo="appearance-state-comparison">
    <app-type>标签输入尺寸与状态 / Tag input size and state</app-type>
    <component :is="demoEnglish ? DemoAppearanceEnglish : DemoAppearance" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="max">
    <app-type>max</app-type>
    <Demo4 />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="data-and-options">
    <span lang="zh-CN">数据与选项</span>
    <span lang="en-US">Data and options</span>
  </h2>

  <section data-demo="search-options">
    <app-type>搜索并选择标签 / Search and select tags</app-type>
    <component :is="demoEnglish ? DemoSearchEnglish : DemoSearch" />
  </section>

  <section data-demo="format-label">
    <app-type>已选内容格式化 / Format selected content</app-type>
    <component :is="demoEnglish ? DemoFormatLabelEnglish : DemoFormatLabel" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="loading-and-waiting">
    <span lang="zh-CN">加载与等待</span>
    <span lang="en-US">Loading and waiting</span>
  </h2>

  <section data-demo="loading">
    <app-type>loading</app-type>
    <component :is="demoEnglish ? Demo5English : Demo5" />
  </section>

  <section data-demo="link-title">
    <app-type>link-title</app-type>
    <component :is="demoEnglish ? Demo1English : Demo1" />
  </section>

  <section data-demo="fallback-option">
    <app-type>fallback-option</app-type>
    <component :is="demoEnglish ? Demo2English : Demo2" />
  </section>

  <section data-demo="async-fallback-restore">
    <app-type>async-fallback-restore</app-type>
    <component :is="demoEnglish ? Demo3English : Demo3" />
  </section>
</template>
