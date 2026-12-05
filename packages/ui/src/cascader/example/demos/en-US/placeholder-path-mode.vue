<script setup>
import { ref } from 'vue'

const menuValue2 = ref('')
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
    <mp-cascader v-model="menuValue2" placeholder="Select a district" :options="options" :path-mode="false" />
    <p role="status">Saved: {{ JSON.stringify(menuValue2) }}</p>
  </mp-space>
</template>
