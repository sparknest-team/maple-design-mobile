<script setup>
import { ref } from 'vue'
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import ActionDemo from './demos/action.vue'
import ActionDemoEnglish from './demos/action.en-US.vue'
import OrganizedAppearanceLab from './demos/appearance-lab.vue'
import OrganizedAppearanceLabEn from './demos/appearance-lab.en-US.vue'
import BasicDemo from './demos/basic.vue'
import BasicDemoEnglish from './demos/basic.en-US.vue'
import ContentContentComparison from './demos/content-comparison.vue'
import ContentContentComparisonEnglish from './demos/content-comparison.en-US.vue'
import CustomIconDemo from './demos/custom-icon.vue'
import CustomIconDemoEnglish from './demos/custom-icon.en-US.vue'
import ContentDismissComparison from './demos/dismiss-comparison.vue'
import ContentDismissComparisonEnglish from './demos/dismiss-comparison.en-US.vue'
import MessageDemo from './demos/message.vue'
import MessageDemoEnglish from './demos/message.en-US.vue'
import ShowIconDemo from './demos/show-icon.vue'
import ShowIconDemoEnglish from './demos/show-icon.en-US.vue'

const type = ref('info')

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="alert">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic"><component :is="english ? BasicDemoEnglish : BasicDemo" /></section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-states">
    <span lang="zh-CN">外观与状态</span>
    <span lang="en-US">Appearance and states</span>
  </h2>

  <section data-demo="appearance-lab">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">外观配置对比</span><span lang="en-US">Appearance configuration comparison</span>
    </h3>
    <component :is="english ? OrganizedAppearanceLabEn : OrganizedAppearanceLab" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="content-comparison">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">标题、对齐与通栏</span><span lang="en-US">Title, alignment and banners</span>
    </h3>
    <component :is="english ? ContentContentComparisonEnglish : ContentContentComparison" />
  </section>

  <section data-demo="show-icon">
    <app-type>{{ english ? 'Hide Icon' : '隐藏图标' }}</app-type>
    <component :is="english ? ShowIconDemoEnglish : ShowIconDemo" />
  </section>

  <section data-demo="action">
    <app-type>{{ english ? 'Action' : '操作区' }}</app-type>
    <component :is="english ? ActionDemoEnglish : ActionDemo" />
  </section>

  <section data-demo="message">
    <app-type>{{ english ? 'Message' : '信息' }}</app-type>
    <component :is="english ? MessageDemoEnglish : MessageDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="customization-and-slots">
    <span lang="zh-CN">自定义与插槽</span>
    <span lang="en-US">Customization and slots</span>
  </h2>

  <section data-demo="custom-icon">
    <app-type>{{ english ? 'Custom Icon' : '自定义图标' }}</app-type>
    <component :is="english ? CustomIconDemoEnglish : CustomIconDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="interaction-and-control">
    <span lang="zh-CN">交互与控制</span>
    <span lang="en-US">Interaction and control</span>
  </h2>

  <section data-demo="dismiss-comparison">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">关闭入口与自定义图标</span><span lang="en-US">Dismiss controls and custom icons</span>
    </h3>
    <component :is="english ? ContentDismissComparisonEnglish : ContentDismissComparison" />
  </section>
</template>
