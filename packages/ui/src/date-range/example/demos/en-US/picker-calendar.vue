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
    <mp-form-item layout="vertical" size="sm" label="Interactive mode (interactive-mode)">
      <mp-radio-group
        v-model="mode"
        aria-label="Interactive mode"
        :options="[
          { label: 'Scroll months (scroll)', value: 'scroll' },
          { label: 'Paged month (page)', value: 'page' },
          { label: 'Week line (line)', value: 'line' },
          { label: 'Column wheel (picker)', value: 'picker' },
        ]"
        variant="enclosed"
        size="sm"
      />
    </mp-form-item>
    <mp-space align="center">
      <span>Include time</span>
      <mp-switch v-model="showTime" aria-label="Include time" />
    </mp-space>
    <mp-space v-if="mode === 'picker'" align="center">
      <span>Hide year column</span>
      <mp-switch v-model="hideYear" aria-label="Hide year column" />
    </mp-space>
    <p>
      Standalone panels also use <code>interactive-mode</code> to switch among the three calendar views and column
      wheels; enable time to compare date-time ranges.
    </p>
    <mp-date-range-picker
      v-model="range"
      :date-fields="dateFields"
      :time-fields="['hour', 'minute']"
      :format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      :value-format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      range-grouping="endpoint"
      :interactive-mode="mode"
      :show-time="showTime"
      :disable-confirm="false"
    />
  </mp-space>
</template>
