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
    <mp-space wrap align="center">
      <span>Include time</span>
      <mp-switch v-model="showTime" aria-label="Include time" />
      <template v-if="mode === 'picker'">
        <span>Hide year column</span>
        <mp-switch v-model="hideYear" aria-label="Hide year column" />
      </template>
    </mp-space>
    <p>
      Both fields and standalone panels share <code>interactive-mode</code> to switch among the four interaction modes
      (default <code>scroll</code>). Enable time to compare date-time selection across modes.
    </p>
    <mp-date
      v-model="current"
      :interactive-mode="mode"
      :show-time="showTime"
      :date-fields="dateFields"
      :time-fields="['hour', 'minute']"
      :format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      :value-format="showTime ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
      placeholder="Open the date panel"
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
