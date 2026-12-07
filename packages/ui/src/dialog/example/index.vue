<script setup>
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import AdvancedPropsDemo from './demos/advanced-props.vue'
import AdvancedPropsDemoEnglish from './demos/advanced-props.en-US.vue'
import AlertDialogDemo from './demos/alert-dialog.vue'
import AlertDialogDemoEnglish from './demos/alert-dialog.en-US.vue'
import AsyncCloseDemo from './demos/async-close.vue'
import AsyncCloseDemoEnglish from './demos/async-close.en-US.vue'
import BasicUsageDemo from './demos/basic-usage.vue'
import BasicUsageDemoEnglish from './demos/basic-usage.en-US.vue'
import ConfirmBoxDemo from './demos/confirm-box.vue'
import ConfirmBoxDemoEnglish from './demos/confirm-box.en-US.vue'
import CustomButtonTextDemo from './demos/custom-button-text.vue'
import CustomButtonTextDemoEnglish from './demos/custom-button-text.en-US.vue'
import CustomFooterDemo from './demos/custom-footer.vue'
import CustomFooterDemoEnglish from './demos/custom-footer.en-US.vue'
import DividersDemo from './demos/dividers.vue'
import DividersDemoEnglish from './demos/dividers.en-US.vue'
import DraggableDemo from './demos/draggable.vue'
import DraggableDemoEnglish from './demos/draggable.en-US.vue'
import FormDialogDemo from './demos/form-dialog.vue'
import FormDialogDemoEnglish from './demos/form-dialog.en-US.vue'
import FunctionCallDemo from './demos/function-call.vue'
import FunctionCallDemoEnglish from './demos/function-call.en-US.vue'
import GuardProtocolDemo from './demos/guard-protocol.vue'
import ServiceContainerDemo from './demos/service-container.vue'
import ServiceContainerDemoEnglish from './demos/service-container.en-US.vue'
import ContentSizeComparison from './demos/size-comparison.vue'
import ContentSizeComparisonEnglish from './demos/size-comparison.en-US.vue'
import TypeIconDemo from './demos/type-icon.vue'
import TypeIconDemoEnglish from './demos/type-icon.en-US.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="dialog">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic-usage">
    <app-type>{{ english ? 'Basic Usage' : '基本使用' }}</app-type>
    <component :is="english ? BasicUsageDemoEnglish : BasicUsageDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="invocation-and-content">
    <span lang="zh-CN">调用方式与内容</span>
    <span lang="en-US">Invocation and content</span>
  </h2>

  <section data-demo="function-call">
    <app-type>{{ english ? 'Function Calls' : 'function call' }}</app-type>
    <component :is="english ? FunctionCallDemoEnglish : FunctionCallDemo" />
  </section>

  <section data-demo="alert-dialog">
    <app-type>{{ english ? 'Alert Dialog' : 'alert dialog' }}</app-type>
    <component :is="english ? AlertDialogDemoEnglish : AlertDialogDemo" />
  </section>

  <section data-demo="confirm-box">
    <app-type>{{ english ? 'Confirm Box' : 'confirm box' }}</app-type>
    <component :is="english ? ConfirmBoxDemoEnglish : ConfirmBoxDemo" />
  </section>

  <section data-demo="type-icon">
    <app-type>{{ english ? 'Semantic Messages' : 'type icon' }}</app-type>
    <component :is="english ? TypeIconDemoEnglish : TypeIconDemo" />
  </section>

  <section data-demo="form-dialog">
    <app-type>{{ english ? 'Dialog Form' : 'form dialog' }}</app-type>
    <component :is="english ? FormDialogDemoEnglish : FormDialogDemo" />
  </section>

  <section data-demo="service-container">
    <app-type>{{ english ? 'Service popup containers' : '函数调用的挂载目标' }}</app-type>
    <component :is="english ? ServiceContainerDemoEnglish : ServiceContainerDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="sizing-and-layout">
    <span lang="zh-CN">尺寸与布局</span>
    <span lang="en-US">Sizing and layout</span>
  </h2>

  <section data-demo="size-comparison">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">弹窗尺寸与长内容</span><span lang="en-US">Dialog sizing and long content</span>
    </h3>
    <component :is="english ? ContentSizeComparisonEnglish : ContentSizeComparison" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="interaction-and-customization">
    <span lang="zh-CN">交互与定制</span>
    <span lang="en-US">Interaction and customization</span>
  </h2>

  <section data-demo="draggable">
    <app-type>{{ english ? 'Drag lifecycle' : '拖动生命周期' }}</app-type>
    <component :is="english ? DraggableDemoEnglish : DraggableDemo" />
  </section>

  <section data-demo="custom-footer">
    <app-type>{{ english ? 'Custom Footer' : 'custom footer' }}</app-type>
    <component :is="english ? CustomFooterDemoEnglish : CustomFooterDemo" />
  </section>

  <section data-demo="dividers">
    <app-type>{{ english ? 'Header and footer dividers' : '上下分割线' }}</app-type>
    <component :is="english ? DividersDemoEnglish : DividersDemo" />
  </section>

  <section data-demo="custom-button-text">
    <app-type>{{ english ? 'Custom Button Text' : 'custom button text' }}</app-type>
    <component :is="english ? CustomButtonTextDemoEnglish : CustomButtonTextDemo" />
  </section>

  <section data-demo="advanced-props">
    <app-type>{{ english ? 'Advanced Props' : '高级用法' }}</app-type>
    <component :is="english ? AdvancedPropsDemoEnglish : AdvancedPropsDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="async-actions-and-closing">
    <span lang="zh-CN">异步与关闭控制</span>
    <span lang="en-US">Async actions and closing</span>
  </h2>

  <section data-demo="async-close">
    <app-type>{{ english ? 'Async Close' : 'async close' }}</app-type>
    <component :is="english ? AsyncCloseDemoEnglish : AsyncCloseDemo" />
  </section>

  <section data-demo="guard-protocol">
    <app-type>异步守卫 / Guard protocol</app-type>
    <GuardProtocolDemo />
  </section>
</template>
