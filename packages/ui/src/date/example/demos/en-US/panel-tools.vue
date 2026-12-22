<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'part' | 'endpoint'>('part')
const selected = ref('2025-01-15 09:00:00')
const viewport = ref('2025-01-01 00:00:00')
function pastDate(months: number) {
  const target = new Date()
  if (months === 0) {
    target.setDate(target.getDate() - 3)
  } else {
    const day = target.getDate()
    target.setDate(1)
    target.setMonth(target.getMonth() - months)
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
    target.setDate(Math.min(day, lastDay))
  }
  return target
}
function recentRange(months: number) {
  const end = new Date()
  const start = new Date(end)
  if (months === 0) {
    start.setDate(start.getDate() - 2)
  } else {
    start.setDate(1)
    start.setMonth(start.getMonth() - months)
    const lastDay = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate()
    start.setDate(Math.min(end.getDate(), lastDay))
  }
  return [start, end]
}
const shortcuts = [
  { label: '3 days ago', value: () => pastDate(0) },
  { label: '1 month ago', value: () => pastDate(1) },
  { label: '6 months ago', value: () => pastDate(6) },
  { label: '1 year ago', value: () => pastDate(12) },
]
const rangeShortcuts = [
  { label: 'Last 3 days', value: () => recentRange(0) },
  { label: 'Last month', value: () => recentRange(1) },
  { label: 'Last 6 months', value: () => recentRange(6) },
  { label: 'Last year', value: () => recentRange(12) },
]
function navigate(value: unknown) {
  if (typeof value === 'string') {
    viewport.value = value
  }
}
</script>
<template>
  <div>
    <p>Selected: {{ selected }}; viewport: {{ viewport }}</p>
    <mp-date-picker
      show-time
      v-model="selected"
      :picker-value="viewport"
      :shortcuts="shortcuts"
      :disable-confirm="false"
      @update:picker-value="navigate"
    />
    <p>Range shortcuts use the same confirmation and validation.</p>
    <mp-radio-group
      v-model="grouping"
      variant="enclosed"
      size="sm"
      aria-label="Range selection mode"
      :options="[
        { label: 'Select in sequence', value: 'part' },
        { label: 'Edit each endpoint', value: 'endpoint' },
      ]"
    />
    <mp-date-range-picker
      :range-grouping="grouping"
      show-time
      :default-value="['2025-01-10 09:00:00', '2025-01-15 09:00:00']"
      :shortcuts="rangeShortcuts"
      :disable-confirm="false"
    />
  </div>
</template>
