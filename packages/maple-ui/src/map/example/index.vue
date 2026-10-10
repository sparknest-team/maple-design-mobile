<script setup lang="ts">
import { computed, ref } from 'vue'
import { AppType, onThemeChange, watchLang } from '@maplejs/maple-cli/client'
import DemoAlias from './demos/alias.vue'
import DemoBasic from './demos/basic.vue'
import DemoConfig from './demos/config.vue'
import DemoEvents from './demos/events.vue'
import DemoFormState from './demos/form-state.vue'

const language = ref('zh-CN')
const english = computed(() => language.value === 'en-US')

watchLang((value) => {
  language.value = value
})
onThemeChange()
</script>

<template>
  <section data-demo="config">
    <app-type>{{ english ? 'Configuration' : '厂商与 key 配置' }}</app-type>
    <DemoConfig />
  </section>

  <section data-demo="basic">
    <app-type>{{ english ? 'Basic Usage' : '基础用法' }}</app-type>
    <DemoBasic />
  </section>

  <section data-demo="alias">
    <app-type>{{ english ? 'Field Alias Mapping' : '字段别名映射' }}</app-type>
    <DemoAlias />
  </section>

  <section data-demo="events">
    <app-type>{{ english ? 'Events' : '事件监听' }}</app-type>
    <DemoEvents />
  </section>

  <section data-demo="form-state">
    <app-type>{{ english ? 'Form States' : '表单状态' }}</app-type>
    <DemoFormState />
  </section>
</template>
