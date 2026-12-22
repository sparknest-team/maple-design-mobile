<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('endpoint')
const range = ref(['2026-12-02 09:00:00', '2026-12-05 18:00:00'])
</script>

<template>
  <mp-space direction="column">
    <mp-radio-group
      v-model="grouping"
      variant="enclosed"
      size="sm"
      aria-label="起止选择模式"
      :options="[
        { label: '按起止', value: 'endpoint' },
        { label: '按日期和时间', value: 'part' },
      ]"
    />
    <mp-date-range v-model="range" show-time :range-grouping="grouping" />
  </mp-space>
</template>
