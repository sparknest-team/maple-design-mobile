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
  { label: '最近三天', value: () => recentRange(0) },
  { label: '最近一个月', value: () => recentRange(1) },
  { label: '最近半年', value: () => recentRange(6) },
  { label: '最近一年', value: () => recentRange(12) },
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
    <p>选择值：{{ selected }}；视口：{{ viewport }}</p>
    <mp-date-picker
      show-time
      v-model="selected"
      :picker-value="viewport"
      :shortcuts="shortcuts"
      :disable-confirm="false"
      presentation="calendar"
      @update:picker-value="navigate"
    />
    <p>范围快捷项走同一套确认与校验。</p>
    <div role="group" aria-label="起止选择模式">
      <mp-button
        size="sm"
        :variant="grouping === 'part' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'part'"
        @click="grouping = 'part'"
      >
        依次选择起止
      </mp-button>
      <mp-button
        size="sm"
        :variant="grouping === 'endpoint' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'endpoint'"
        @click="grouping = 'endpoint'"
      >
        分别编辑起止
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
