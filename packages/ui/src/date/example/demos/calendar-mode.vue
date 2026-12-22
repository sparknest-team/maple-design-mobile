<script setup lang="ts">
import { computed, ref } from 'vue'
import type { DateInteractiveMode } from '@maple-design/ui-vue'

const mode = ref<DateInteractiveMode>('scroll')
const showTime = ref(false)
const hideYear = ref(false)
const dateFields = computed(() => (hideYear.value ? (['month', 'day'] as const) : (['year', 'month', 'day'] as const)))
const dateValue = ref('2026-10-20')
const dateTimeValue = ref('2026-10-20 09:30')
const current = computed({
  get: () => (showTime.value ? dateTimeValue.value : dateValue.value),
  set: (value) => {
    if (showTime.value) {
      dateTimeValue.value = value
    } else {
      dateValue.value = value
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
    <mp-space wrap align="center">
      <span>包含时间</span>
      <mp-switch v-model="showTime" aria-label="包含时间" />
      <template v-if="mode === 'picker'">
        <span>不选择年份</span>
        <mp-switch v-model="hideYear" aria-label="不选择年份" />
      </template>
    </mp-space>
    <p>
      字段与独立面板共用 <code>interactive-mode</code> 切换四种交互形态（默认
      <code>scroll</code>），开启“包含时间”可对比各模式下的时间选择布局。
    </p>
    <mp-date
      v-model="current"
      :interactive-mode="mode"
      :show-time="showTime"
      :date-fields="dateFields"
      :time-fields="['hour', 'minute']"
      :format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      :value-format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      placeholder="点击打开日期面板"
      clearable
    />
    <mp-date-picker
      v-model="current"
      :interactive-mode="mode"
      :show-time="showTime"
      :date-fields="dateFields"
      :time-fields="['hour', 'minute']"
      :format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      :value-format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      :disable-confirm="false"
    />
  </mp-space>
</template>
