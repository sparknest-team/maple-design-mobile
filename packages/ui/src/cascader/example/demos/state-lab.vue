<script setup>
import { reactive, ref } from 'vue'

const value = ref('shanghai')
const options = [
  {
    label: '华东',
    value: 'east',
    children: [
      { label: '上海', value: 'shanghai' },
      { label: '杭州', value: 'hangzhou' },
    ],
  },
]
const state = reactive({ disabled: false, readonly: false })
const danger = ref(false)
</script>
<template>
  <mp-space direction="column" :size="16">
    <mp-space wrap>
      <mp-checkbox v-model="state.disabled">禁用</mp-checkbox>
      <mp-checkbox v-model="state.readonly">只读</mp-checkbox>
      <mp-checkbox v-model="danger">错误</mp-checkbox>
    </mp-space>
    <mp-cascader
      v-model="value"
      :options="options"
      clearable
      v-bind="state"
      :status="danger ? 'danger' : undefined"
    ></mp-cascader>
  </mp-space>
</template>
