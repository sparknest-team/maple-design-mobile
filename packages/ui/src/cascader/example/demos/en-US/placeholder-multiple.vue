<script setup>
import { ref } from 'vue'

const multipleValue = ref([])
const options = [
  {
    label: 'Zhejiang',
    value: 'zhejiang',
    children: [
      {
        label: 'Hangzhou',
        value: 'hangzhou',
        children: [
          { label: 'West Lake District', value: 'xihu' },
          { label: 'Gongshu District', value: 'gongshu' },
        ],
      },
      {
        label: 'Ningbo',
        value: 'ningbo',
      },
    ],
  },
  {
    label: 'Jiangsu',
    value: 'jiangsu',
    children: [
      { label: 'Nanjing', value: 'nanjing' },
      { label: 'Suzhou', value: 'suzhou' },
    ],
  },
]
</script>

<template>
  <mp-space direction="column" size="lg">
    <mp-cascader v-model="multipleValue" path-mode placeholder="Select regions" :options="options" multiple show-tags />
    <p role="status">Saved: {{ JSON.stringify(multipleValue) }}</p>
  </mp-space>
</template>
