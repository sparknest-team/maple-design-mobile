<script setup>
import { reactive, ref } from 'vue'

const value = ref('shanghai')
const options = [
  {
    label: 'East China',
    value: 'east',
    children: [
      { label: 'Shanghai', value: 'shanghai' },
      { label: 'Hangzhou', value: 'hangzhou' },
    ],
  },
]
const state = reactive({ disabled: false, readonly: false })
const danger = ref(false)
</script>
<template>
  <mp-space direction="column" :size="16">
    <mp-space wrap>
      <mp-checkbox v-model="state.disabled">Disabled</mp-checkbox>
      <mp-checkbox v-model="state.readonly">Read-only</mp-checkbox>
      <mp-checkbox v-model="danger">Danger</mp-checkbox>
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
