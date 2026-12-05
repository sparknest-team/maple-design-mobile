<script setup>
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import AreaPickerDemo from './demos/area-picker.vue'
import AreaPickerDemoEn from './demos/en-US/area-picker.vue'
import CascadePickerDemo from './demos/cascade-picker.vue'
import CascadePickerDemoEn from './demos/en-US/cascade-picker.vue'
import ColumnsCountDemo from './demos/columns-count.vue'
import ColumnsCountDemoEn from './demos/en-US/columns-count.vue'
import DisabledDemo from './demos/disabled.vue'
import DisabledDemoEn from './demos/en-US/disabled.vue'
import FunctionCallDemo from './demos/function-call.vue'
import FunctionCallDemoEn from './demos/en-US/function-call.vue'
import MultiplePickerDemo from './demos/multiple-picker.vue'
import MultiplePickerDemoEn from './demos/en-US/multiple-picker.vue'
import SinglePickerDemo from './demos/single-picker.vue'
import SinglePickerDemoEn from './demos/en-US/single-picker.vue'
import TwoWayBindingDemo from './demos/two-way-binding.vue'
import TwoWayBindingDemoEn from './demos/en-US/two-way-binding.vue'
import ValueMappingDemo from './demos/value-mapping.vue'
import ValueMappingDemoEn from './demos/en-US/value-mapping.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="picker">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="single-picker">
    <app-type>{{ english ? 'Single column' : '单列选择' }}</app-type>
    <component :is="english ? SinglePickerDemoEn : SinglePickerDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="selection-modes-and-options">
    <span lang="zh-CN">选择模式与选项</span>
    <span lang="en-US">Selection modes and options</span>
  </h2>

  <section data-demo="multiple-picker">
    <app-type>{{ english ? 'Multiple columns' : '多列选择' }}</app-type>
    <component :is="english ? MultiplePickerDemoEn : MultiplePickerDemo" />
  </section>

  <section data-demo="cascade-picker">
    <app-type>{{ english ? 'Cascading columns' : '级联选择' }}</app-type>
    <component :is="english ? CascadePickerDemoEn : CascadePickerDemo" />
  </section>

  <section data-demo="area-picker">
    <app-type>{{ english ? 'Region selection' : '地区选择' }}</app-type>
    <component :is="english ? AreaPickerDemoEn : AreaPickerDemo" />
  </section>

  <section data-demo="columns-count">
    <app-type>{{ english ? 'Visible columns' : '显示列数' }}</app-type>
    <component :is="english ? ColumnsCountDemoEn : ColumnsCountDemo" />
  </section>

  <section data-demo="value-mapping">
    <app-type>{{ english ? 'Labels and saved values' : '显示文字与保存值' }}</app-type>
    <component :is="english ? ValueMappingDemoEn : ValueMappingDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="interaction-and-invocation">
    <span lang="zh-CN">交互与调用方式</span>
    <span lang="en-US">Interaction and invocation</span>
  </h2>

  <section data-demo="disabled">
    <app-type>{{ english ? 'Disabled picker' : '禁用选择器' }}</app-type>
    <component :is="english ? DisabledDemoEn : DisabledDemo" />
  </section>

  <section data-demo="two-way-binding">
    <app-type>{{ english ? 'Two-way binding' : '双向绑定' }}</app-type>
    <component :is="english ? TwoWayBindingDemoEn : TwoWayBindingDemo" />
  </section>

  <section data-demo="function-call">
    <app-type>{{ english ? 'Function call' : '函数调用' }}</app-type>
    <component :is="english ? FunctionCallDemoEn : FunctionCallDemo" />
  </section>
</template>
