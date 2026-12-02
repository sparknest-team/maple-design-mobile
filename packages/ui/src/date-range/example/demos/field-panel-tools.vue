<script setup lang="ts">
import { ref } from 'vue'
import type { DateShortcut } from '@maple-design/ui-vue'

const selected = ref(['2025-01-15', '2025-01-20'])
const viewport = ref(['2025-01-01', '2025-02-01'])
const notice = ref('')
const shortcutNotice = ref('')
const shortcuts: DateShortcut[] = [
  { label: '下个月', value: ['2025-02-15', '2025-02-20'] },
  { label: '不可选', value: ['2025-03-01', '2025-03-05'], disabled: true },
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
  <mp-date-range
    v-model="selected"
    panel-type="calendar"
    :input-editable="false"
    format="DD/MM/YYYY"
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
