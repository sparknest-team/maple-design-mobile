<script setup lang="ts">
import { ref } from 'vue'
import type { DateShortcut } from '@maple-design/ui-vue'

const selected = ref('2025-01-15 09:00:00')
const viewport = ref('2025-01-01 00:00:00')
const notice = ref('')
const shortcutNotice = ref('')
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
const shortcuts: DateShortcut[] = [
  { label: '3 days ago', value: () => pastDate(0) },
  { label: '1 month ago', value: () => pastDate(1) },
  { label: '6 months ago', value: () => pastDate(6) },
  { label: '1 year ago', value: () => pastDate(12) },
]
function navigate(value: unknown) {
  if (typeof value === 'string') {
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
  <mp-date
    show-time
    v-model="selected"
    :input-editable="false"
    format="DD/MM/YYYY HH:mm:ss"
    :date-picker-props="{ pickerValue: viewport, shortcuts }"
    @update:picker-value="navigate"
    @picker-value-change="observe"
    @select-shortcut="choose"
  />
  <p>Selected model: {{ selected }}；Controlled viewport: {{ viewport }}</p>
  <p>Viewport event: {{ notice }}；Shortcut event: {{ shortcutNotice }}</p>
  <p>Navigation does not change selection. Shortcuts select a draft; Confirm commits it.</p>
</template>
