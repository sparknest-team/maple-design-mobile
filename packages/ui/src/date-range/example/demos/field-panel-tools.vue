<script setup lang="ts">
import { ref } from 'vue'
import type { DateShortcut } from '@maple-design/ui-vue'

const grouping = ref<'part' | 'endpoint'>('part')
const selected = ref(['2025-01-15 09:00:00', '2025-01-20 18:00:00'])
const viewport = ref(['2025-01-01 00:00:00', '2025-02-01 00:00:00'])
const notice = ref('')
const shortcutNotice = ref('')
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
const shortcuts: DateShortcut[] = [
  { label: '最近三天', value: () => recentRange(0) },
  { label: '最近一个月', value: () => recentRange(1) },
  { label: '最近半年', value: () => recentRange(6) },
  { label: '最近一年', value: () => recentRange(12) },
]
function navigate(value: unknown) {
  if (Array.isArray(value) && value.length === 2 && value.every((part) => typeof part === 'string')) {
    viewport.value = value
  }
}
function observe(_value: unknown, _dates: unknown, texts: unknown) {
  notice.value = String(texts)
}
function choose(shortcut: DateShortcut) {
  shortcutNotice.value = String(shortcut.label)
}
</script>

<template>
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
  <mp-date-range
    :range-grouping="grouping"
    show-time
    v-model="selected"
    panel-type="calendar"
    :input-editable="false"
    format="DD/MM/YYYY HH:mm:ss"
    :picker-value="viewport"
    :shortcuts="shortcuts"
    @update:picker-value="navigate"
    @picker-value-change="observe"
    @select-shortcut="choose"
  />
  <p>选择模型：{{ selected }}；受控视口：{{ viewport }}</p>
  <p>视口通知：{{ notice }}；快捷项通知：{{ shortcutNotice }}</p>
  <p>翻月时保留已选日期。快捷项先选择草稿，确认后提交。</p>
</template>
