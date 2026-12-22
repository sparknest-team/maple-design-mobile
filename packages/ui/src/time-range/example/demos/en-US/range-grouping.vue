<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('part')
const times = ref(['09:00:00', '18:00:00'])
</script>

<template>
  <div class="grouping-example">
    <mp-radio-group
      v-model="grouping"
      variant="enclosed"
      size="sm"
      aria-label="Range selection mode"
      :options="[
        { label: 'By endpoint', value: 'endpoint' },
        { label: 'Paired time columns', value: 'part' },
      ]"
    />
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
