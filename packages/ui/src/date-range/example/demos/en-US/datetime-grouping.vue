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
      aria-label="Range selection mode"
      :options="[
        { label: 'By endpoint', value: 'endpoint' },
        { label: 'By date and time', value: 'part' },
      ]"
    />
    <mp-date-range v-model="range" show-time :range-grouping="grouping" />
  </mp-space>
</template>
