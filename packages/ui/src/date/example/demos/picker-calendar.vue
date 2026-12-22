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
      aria-label="面板交互模式"
      :options="[
        { label: '多月滚动 (scroll)', value: 'scroll' },
        { label: '翻页月历 (page)', value: 'page' },
        { label: '单周行 (line)', value: 'line' },
        { label: '列式滚轮 (picker)', value: 'picker' },
      ]"
      variant="enclosed"
      size="sm"
    />
    <mp-date-picker v-model="date" :interactive-mode="mode" />
  </mp-space>
</template>
