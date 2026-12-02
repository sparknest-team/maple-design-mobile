<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('part')
const withTime = ref(false)
const dates = ref(['2026-12-02', '2026-12-05'])
const datesWithTime = ref(['2026-12-02 09:00:00', '2026-12-05 18:00:00'])
</script>

<template>
  <div class="grouping-example">
    <div>
      <mp-button
        size="sm"
        :variant="grouping === 'endpoint' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'endpoint'"
        @click="grouping = 'endpoint'"
        >By endpoint</mp-button
      >
      <mp-button
        size="sm"
        :variant="grouping === 'part' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'part'"
        @click="grouping = 'part'"
        >Shared calendar</mp-button
      >
    </div>
    <mp-checkbox v-model="withTime" edit-mode="direct">Include time</mp-checkbox>
    <template v-if="withTime">
      <mp-date-range v-model="datesWithTime" :range-grouping="grouping" show-time />
      <mp-date-range-picker v-model="datesWithTime" :range-grouping="grouping" show-time />
    </template>
    <template v-else>
      <mp-date-range v-model="dates" :range-grouping="grouping" />
      <mp-date-range-picker v-model="dates" :range-grouping="grouping" />
    </template>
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
