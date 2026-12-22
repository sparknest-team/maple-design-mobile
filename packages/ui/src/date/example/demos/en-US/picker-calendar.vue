<script setup lang="ts">
import { ref } from 'vue'
import type { DateInteractiveMode } from '@maple-design/ui-vue'

const mode = ref<DateInteractiveMode>('scroll')
const date = ref('2026-04-08')
</script>

<template>
  <mp-space direction="column" align="stretch" size="lg">
    <mp-radio-group
      v-model="mode"
      aria-label="Panel interactive mode"
      :options="[
        { label: 'Scroll months (scroll)', value: 'scroll' },
        { label: 'Paged month (page)', value: 'page' },
        { label: 'Week line (line)', value: 'line' },
        { label: 'Column wheel (picker)', value: 'picker' },
      ]"
      variant="enclosed"
      size="sm"
    />
    <mp-date-picker v-model="date" :interactive-mode="mode" />
  </mp-space>
</template>
