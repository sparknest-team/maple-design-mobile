<script setup lang="ts">
const options = [
  {
    isGroup: true,
    label: 'North China',
    options: [
      { value: 'beijing', label: 'Beijing' },
      { value: 'tianjin', label: 'Tianjin' },
    ],
  },
  {
    isGroup: true,
    label: 'East China',
    options: [
      { value: 'shanghai', label: 'Shanghai' },
      { value: 'hangzhou', label: 'Hangzhou' },
    ],
  },
]
</script>

<template>
  <mp-select :options="options" placeholder="Grouped suggestions" :style="{ width: '280px' }" />
</template>
