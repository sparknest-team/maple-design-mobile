<script setup>
import { ref } from 'vue'

const variant = ref('filled')
const options = [{ label: '地区', value: 'region' }]
</script>

<template>
  <mp-space direction="column">
    <mp-select v-model="variant" aria-label="字段样式" :options="['filled', 'outline', 'standard']" />
    <mp-cascader :variant="variant" :options="options" placeholder="地区" />
  </mp-space>
</template>
