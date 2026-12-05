<script setup lang="ts">
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import DemoBasic from './demos/basic.vue'
import DemoComponentPreviewGroup from './demos/component-preview-group.vue'
import DemoComponentPreviewGroupEnglish from './demos/component-preview-group.en-US.vue'
import DemoComponentPreview from './demos/component-preview.vue'
import DemoComponentPreviewEnglish from './demos/component-preview.en-US.vue'
import ContentContentComparison from './demos/content-comparison.vue'
import ContentContentComparisonEnglish from './demos/content-comparison.en-US.vue'
import OrganizedControllerLifecycle from './demos/controller-lifecycle.vue'
import DemoDisablePreview from './demos/disable-preview.vue'
import DemoError from './demos/error.vue'
import DemoErrorEnglish from './demos/error.en-US.vue'
import DemoFitMode from './demos/fit-mode.vue'
import DemoHideFooterNever from './demos/hide-footer-never.vue'
import DemoHideFooterNeverEnglish from './demos/hide-footer-never.en-US.vue'
import DemoImperativePreview from './demos/imperative-preview.vue'
import DemoImperativePreviewEnglish from './demos/imperative-preview.en-US.vue'
import DemoLazy from './demos/lazy.vue'
import DemoLoader from './demos/loader.vue'
import DemoLoaderEnglish from './demos/loader.en-US.vue'
import DemoOverlayClosable from './demos/overlay-closable.vue'
import DemoPresentation from './demos/presentation.vue'
import DemoPreviewEntry from './demos/preview-entry.vue'
import DemoPreviewEntryEnglish from './demos/preview-entry.en-US.vue'
import DemoPreviewFeatures from './demos/preview-features.vue'
import DemoPreviewFeaturesEnglish from './demos/preview-features.en-US.vue'
import DemoPreviewGroup from './demos/preview-group.vue'
import DemoPreviewPopupContainer from './demos/preview-popup-container.vue'
import DemoRipple from './demos/ripple.vue'
import OrganizedTrackLifecycle from './demos/track-lifecycle.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="image">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic">
    <app-type>{{ english ? 'Basic usage' : '基础用法' }}</app-type>
    <DemoBasic />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="image-presentation-and-states">
    <span lang="zh-CN">图片展示与状态</span>
    <span lang="en-US">Image presentation and states</span>
  </h2>

  <section data-demo="fit-mode">
    <app-type>{{ english ? 'Fit mode' : '填充模式' }}</app-type>
    <DemoFitMode />
  </section>

  <section data-demo="content-comparison">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">图片说明与附加内容</span><span lang="en-US">Captions and additional content</span>
    </h3>
    <component :is="english ? ContentContentComparisonEnglish : ContentContentComparison" />
  </section>

  <section data-demo="error">
    <app-type>{{ english ? 'Error state' : '错误状态' }}</app-type>
    <component :is="english ? DemoErrorEnglish : DemoError" />
  </section>

  <section data-demo="loader">
    <app-type>{{ english ? 'Loading' : '加载状态' }}</app-type>
    <component :is="english ? DemoLoaderEnglish : DemoLoader" />
  </section>

  <section data-demo="lazy">
    <app-type>{{ english ? 'Lazy load and fallback' : '懒加载与回退' }}</app-type>
    <DemoLazy />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="preview-entries-and-groups">
    <span lang="zh-CN">预览入口与分组</span>
    <span lang="en-US">Preview entries and groups</span>
  </h2>

  <section data-demo="disable-preview">
    <app-type>{{ english ? 'Disable preview' : '禁用预览' }}</app-type>
    <DemoDisablePreview />
  </section>

  <section data-demo="preview-entry">
    <app-type>{{ english ? 'Preview entry' : '预览入口与受控' }}</app-type>
    <component :is="english ? DemoPreviewEntryEnglish : DemoPreviewEntry" />
  </section>

  <section data-demo="component-preview">
    <app-type>{{ english ? 'Single preview' : '单图 Preview' }}</app-type>
    <component :is="english ? DemoComponentPreviewEnglish : DemoComponentPreview" />
  </section>

  <section data-demo="imperative-preview">
    <app-type>{{ english ? 'Imperative preview' : '命令式预览' }}</app-type>
    <component :is="english ? DemoImperativePreviewEnglish : DemoImperativePreview" />
  </section>

  <section data-demo="preview-group">
    <app-type>{{ english ? 'Preview group' : '图片预览组' }}</app-type>
    <DemoPreviewGroup />
  </section>

  <section data-demo="component-preview-group">
    <app-type>{{ english ? 'Data-driven group' : '数据驱动预览组' }}</app-type>
    <component :is="english ? DemoComponentPreviewGroupEnglish : DemoComponentPreviewGroup" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="preview-customization-and-interaction">
    <span lang="zh-CN">预览定制与交互</span>
    <span lang="en-US">Preview customization and interaction</span>
  </h2>

  <section data-demo="ripple">
    <app-type>{{ english ? 'Ripple and inline' : '水波与行内' }}</app-type>
    <DemoRipple />
  </section>

  <section data-demo="overlay-closable">
    <app-type>{{ english ? 'Close on overlay' : '点击背景层关闭' }}</app-type>
    <DemoOverlayClosable />
  </section>

  <section data-demo="hide-footer-never">
    <app-type>{{ english ? 'Keep footer on error' : '错误时仍显示 Footer' }}</app-type>
    <component :is="english ? DemoHideFooterNeverEnglish : DemoHideFooterNever" />
  </section>

  <section data-demo="preview-features">
    <app-type>{{ english ? 'Custom preview' : '自定义预览内容' }}</app-type>
    <component :is="english ? DemoPreviewFeaturesEnglish : DemoPreviewFeatures" />
  </section>

  <section data-demo="presentation">
    <app-type>{{ english ? 'Size, radius and position' : '尺寸、圆角与位置' }}</app-type>
    <DemoPresentation />
  </section>

  <section data-demo="preview-popup-container">
    <app-type>{{ english ? 'Popup container' : '指定挂载容器' }}</app-type>
    <DemoPreviewPopupContainer />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="lifecycle">
    <span lang="zh-CN">生命周期</span>
    <span lang="en-US">Lifecycle</span>
  </h2>

  <section data-demo="track-lifecycle">
    <app-type>{{ english ? 'track-lifecycle' : 'PreviewGroup track lifecycle / 轨道生命周期' }}</app-type>
    <OrganizedTrackLifecycle />
  </section>

  <section data-demo="controller-lifecycle">
    <app-type>{{ english ? 'Preview Interaction Lifecycle' : '预览交互生命周期' }}</app-type>
    <OrganizedControllerLifecycle />
  </section>
</template>
