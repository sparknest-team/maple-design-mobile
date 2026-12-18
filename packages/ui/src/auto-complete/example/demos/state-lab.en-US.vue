<script setup>
import { reactive as __demoReactive, ref } from 'vue'

const value = ref('Engineering')
const options = [{ value: 'Engineering' }, { value: 'Engineering platform' }, { value: 'Design' }]
const __demoState = __demoReactive({ disabled: false, readonly: false })
const danger = ref(false)
</script>
<template>
  <mp-space direction="column" :size="16">
    <mp-space wrap>
      <mp-checkbox v-model="__demoState['disabled']">disabled</mp-checkbox>
      <mp-checkbox v-model="__demoState['readonly']">readonly</mp-checkbox>
      <mp-checkbox v-model="danger">danger</mp-checkbox>
    </mp-space>
    <mp-auto-complete
      v-model="value"
      :options="options"
      clearable
      v-bind="__demoState"
      :status="danger ? 'danger' : undefined"
    ></mp-auto-complete>
  </mp-space>
</template>
