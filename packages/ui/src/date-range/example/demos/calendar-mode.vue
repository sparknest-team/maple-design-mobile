<script setup lang="ts">
import { computed, ref } from 'vue'
import type { DateInteractiveMode } from '@maple-design/ui-vue'

const mode = ref<DateInteractiveMode>('scroll')
const showTime = ref(false)
const hideYear = ref(false)
const dateFields = computed(() => (hideYear.value ? (['month', 'day'] as const) : (['year', 'month', 'day'] as const)))
const dateRange = ref<string[]>([])
const dateTimeRange = ref<string[]>([])
const range = computed({
  get: () => (showTime.value ? dateTimeRange.value : dateRange.value),
  set: (value) => {
    if (showTime.value) {
      dateTimeRange.value = value
    } else {
      dateRange.value = value
    }
  },
})
</script>

<template>
  <mp-space direction="column" align="stretch" size="lg">
    <mp-form-item layout="vertical" size="sm" label="交互模式 (interactive-mode)">
      <mp-radio-group
        v-model="mode"
        aria-label="交互模式"
        :options="[
          { label: '多月滚动 (scroll)', value: 'scroll' },
          { label: '翻页月历 (page)', value: 'page' },
          { label: '单周行 (line)', value: 'line' },
          { label: '列式滚轮 (picker)', value: 'picker' },
        ]"
        variant="enclosed"
        size="sm"
      />
    </mp-form-item>
    <mp-space align="center">
      <span>包含时间</span>
      <mp-switch v-model="showTime" aria-label="包含时间" />
    </mp-space>
    <mp-space v-if="mode === 'picker'" align="center">
      <span>不选择年份</span>
      <mp-switch v-model="hideYear" aria-label="不选择年份" />
    </mp-space>
    <p>
      通过
      <code>interactive-mode</code> 切换三种日历视图与列式滚轮；开启“包含时间”可体验日期时间范围，切换模式保留已选值。
    </p>
    <mp-date-range
      v-model="range"
      range-grouping="endpoint"
      :date-fields="dateFields"
      :time-fields="['hour', 'minute']"
      :format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      :value-format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      :interactive-mode="mode"
      :show-time="showTime"
      :disable-confirm="false"
    />
  </mp-space>
</template>
