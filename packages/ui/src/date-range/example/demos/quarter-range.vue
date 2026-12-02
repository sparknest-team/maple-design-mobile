<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('part')
const quarters = ref(['2026-01', '2026-07'])
</script>

<template>
  <div class="quarter-range-example">
    <div>
      <mp-button
        size="sm"
        :variant="grouping === 'endpoint' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'endpoint'"
        @click="grouping = 'endpoint'"
        >按起止</mp-button
      >
      <mp-button
        size="sm"
        :variant="grouping === 'part' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'part'"
        @click="grouping = 'part'"
        >共用季度面板</mp-button
      >
    </div>
    <mp-date-range v-model="quarters" type="quarter" :range-grouping="grouping" />
    <mp-date-range-picker :disable-confirm="false" v-model="quarters" type="quarter" :range-grouping="grouping">
      <template #extra><small>报表按自然季度汇总。</small></template>
    </mp-date-range-picker>
  </div>
</template>

<style scoped>
.quarter-range-example {
  display: grid;
  justify-items: start;
  gap: 12px;
  max-width: 100%;
}
</style>
