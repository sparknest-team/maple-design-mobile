<script setup>
import { demoEnglish } from '@maple-design/cli-vue/demo-language'
import OrganizedAppearanceLab from './demos/appearance-lab.vue'
import OrganizedAppearanceLabEnglish from './demos/appearance-lab.en-US.vue'
import ControlSizes from './demos/control-sizes.vue'
import ControlSizesEnglish from './demos/control-sizes.en-US.vue'
import SharedLoadingDemo from './demos/loading.vue'
import SharedLoadingDemoEnglish from './demos/loading.en-US.vue'
</script>
<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="field-decorator">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="control-sizes">
    <h3>Form controls / 表单控件尺寸对照</h3>
    <component :is="demoEnglish ? ControlSizesEnglish : ControlSizes" />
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

  <h2 class="mobile-demo-group-heading" data-demo-group="loading-and-waiting">
    <span lang="zh-CN">加载与等待</span>
    <span lang="en-US">Loading and waiting</span>
  </h2>

  <section data-demo="shared-loading">
    <h3>共享字段加载 / Shared field loading</h3>
    <component :is="demoEnglish ? SharedLoadingDemoEnglish : SharedLoadingDemo" />
  </section>
</template>
