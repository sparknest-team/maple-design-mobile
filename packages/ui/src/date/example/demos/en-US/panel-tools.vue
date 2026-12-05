<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'part' | 'endpoint'>('part')
const selected = ref('2025-01-15 09:00:00')
const viewport = ref('2025-01-01 00:00:00')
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
const rangeShortcuts = [
  { label: 'Last 3 days', value: () => recentRange(0) },
  { label: 'Last month', value: () => recentRange(1) },
  { label: 'Last 6 months', value: () => recentRange(6) },
  { label: 'Last year', value: () => recentRange(12) },
]
const shortcuts = rangeShortcuts.map(({ label, value }) => ({ label, value: () => value()[0] }))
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
      presentation="calendar"
      @update:picker-value="navigate"
    />
    <p>Range shortcuts use the same confirmation and validation.</p>
    <div role="group" aria-label="Range selection mode">
      <mp-button
        size="sm"
        :variant="grouping === 'part' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'part'"
        @click="grouping = 'part'"
      >
        Select in sequence
      </mp-button>
      <mp-button
        size="sm"
        :variant="grouping === 'endpoint' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'endpoint'"
        @click="grouping = 'endpoint'"
      >
        Edit each endpoint
      </mp-button>
    </div>
    <mp-date-range-picker
      :range-grouping="grouping"
      show-time
      :default-value="['2025-01-10 09:00:00', '2025-01-15 09:00:00']"
      :shortcuts="rangeShortcuts"
      :disable-confirm="false"
      presentation="calendar"
    />
  </div>
</template>
