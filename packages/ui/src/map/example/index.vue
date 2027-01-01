<script setup lang="ts">
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import SdkConfig from './demos/sdk-config.vue'
import SdkConfigEn from './demos/sdk-config.en-US.vue'
import Basic from './demos/basic.vue'
import BasicEn from './demos/basic.en-US.vue'
import FieldAlias from './demos/field-alias.vue'
import FieldAliasEn from './demos/field-alias.en-US.vue'
import FormStates from './demos/form-states.vue'
import FormStatesEn from './demos/form-states.en-US.vue'
import EditMode from './demos/edit-mode.vue'
import EditModeEn from './demos/edit-mode.en-US.vue'
import Overlays from './demos/overlays.vue'
import OverlaysEn from './demos/overlays.en-US.vue'
import Picker from './demos/picker.vue'
import PickerEn from './demos/picker.en-US.vue'
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="map">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="sdk-config">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">本地调试密钥配置</span>
      <span lang="en-US">Local debug key configuration</span>
    </h3>
    <component :is="english ? SdkConfigEn : SdkConfig" />
  </section>

  <section data-demo="basic">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">基础用法</span>
      <span lang="en-US">Basic usage</span>
    </h3>
    <component :is="english ? BasicEn : Basic" />
  </section>

  <section data-demo="picker">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">弹窗选点与异步检索</span>
      <span lang="en-US">Dialog picker and async search</span>
    </h3>
    <component :is="english ? PickerEn : Picker" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="overlays">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">图层子组件组合</span>
      <span lang="en-US">Overlay composition</span>
    </h3>
    <component :is="english ? OverlaysEn : Overlays" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="data-and-options">
    <span lang="zh-CN">数据与选项</span>
    <span lang="en-US">Data and options</span>
  </h2>

  <section data-demo="field-alias">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">字段别名与范围映射</span>
      <span lang="en-US">Field alias and scope mapping</span>
    </h3>
    <component :is="english ? FieldAliasEn : FieldAlias" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-states">
    <span lang="zh-CN">外观与状态</span>
    <span lang="en-US">Appearance and states</span>
  </h2>

  <section data-demo="form-states">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">表单状态与阅读态</span>
      <span lang="en-US">Form states and read-pretty</span>
    </h3>
    <component :is="english ? FormStatesEn : FormStates" />
  </section>

  <section data-demo="edit-mode">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">编辑模式切换</span>
      <span lang="en-US">Edit mode switching</span>
    </h3>
    <component :is="english ? EditModeEn : EditMode" />
  </section>
</template>
