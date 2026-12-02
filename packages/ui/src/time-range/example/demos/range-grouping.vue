<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('part')
const times = ref(['09:00:00', '18:00:00'])
</script>

<template>
  <div class="grouping-example">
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
        >双组时间列</mp-button
      >
    </div>
    <mp-time-range v-model="times" :range-grouping="grouping" />
    <mp-time-range-picker v-model="times" :range-grouping="grouping" />
  </div>
</template>

<style scoped>
.grouping-example {
  display: grid;
  justify-items: start;
  gap: 12px;
  max-width: 100%;
}
</style>
