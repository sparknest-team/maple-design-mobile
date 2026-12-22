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
  { label: '三天前', value: () => pastDate(0) },
  { label: '一个月前', value: () => pastDate(1) },
  { label: '半年前', value: () => pastDate(6) },
  { label: '一年前', value: () => pastDate(12) },
]
const rangeShortcuts = [
  { label: '最近三天', value: () => recentRange(0) },
  { label: '最近一个月', value: () => recentRange(1) },
  { label: '最近半年', value: () => recentRange(6) },
  { label: '最近一年', value: () => recentRange(12) },
]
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
      @update:picker-value="navigate"
    />
    <p>范围快捷项走同一套确认与校验。</p>
    <mp-radio-group
      v-model="grouping"
      variant="enclosed"
      size="sm"
      aria-label="起止选择模式"
      :options="[
        { label: '依次选择起止', value: 'part' },
        { label: '分别编辑起止', value: 'endpoint' },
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
