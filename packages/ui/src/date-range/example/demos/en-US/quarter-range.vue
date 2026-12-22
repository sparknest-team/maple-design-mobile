<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('part')
const quarters = ref(['2026-01', '2026-07'])
</script>

<template>
  <div class="quarter-range-example">
    <mp-radio-group
      v-model="grouping"
      variant="enclosed"
      size="sm"
      aria-label="Quarter selection mode"
      :options="[
        { label: 'By endpoint', value: 'endpoint' },
        { label: 'Paired wheels', value: 'part' },
      ]"
    />
    <mp-date-range v-model="quarters" type="quarter" :range-grouping="grouping" />
    <mp-date-range-picker :disable-confirm="false" v-model="quarters" type="quarter" :range-grouping="grouping">
      <template #extra><small>Reports use calendar quarters.</small></template>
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
