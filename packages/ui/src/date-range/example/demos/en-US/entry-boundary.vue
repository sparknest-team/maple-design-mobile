<script setup lang="ts">
import { ref } from 'vue'
import type { DateValue } from '@maple-design/ui-vue'

const limited = ref(true)
const blockEnd20 = ref(false)
const disabledEnd = (date: Date, side: 'start' | 'end') => side === 'end' && blockEnd20.value && date.getDate() === 20
const fieldValue = ref<DateValue[]>(['2025-02-12', '2025-02-14'])
const panelValue = ref<DateValue[]>(['2025-02-12', '2025-02-14'])
const week = ref<0 | 1 | 6>(1)
</script>

<template>
  <div class="entry-demo">
    <p>Limit selectable dates to February 2025; removing limits does not change the existing selection.</p>
    <mp-button @click="limited = !limited">{{ limited ? 'Remove limits' : 'Apply limits' }}</mp-button>
    <p>Switch the first weekday: headers and date columns update together, without changing the selection.</p>
    <mp-radio-group
      v-model="week"
      variant="enclosed"
      size="sm"
      aria-label="First day of week"
      :options="[
        { label: 'Sunday first', value: 0 },
        { label: 'Monday first', value: 1 },
        { label: 'Saturday first', value: 6 },
      ]"
    />
    <div>
      <p>Range field: input, popup and confirmation ownership.</p>
      <mp-date-range
        v-model="fieldValue"
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        :day-start-of-week="week"
      />
    </div>
    <div>
      <p>Range panel: the selected first weekday; confirm to commit.</p>
      <mp-checkbox v-model="blockEnd20">Disable day 20 as the end (keep the committed value)</mp-checkbox>
      <mp-date-range-picker
        range-grouping="endpoint"
        v-model="panelValue"
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        :day-start-of-week="week"
        :disable-confirm="false"
        :disabled-date="disabledEnd"
      >
        <template #actions="{ confirm, disabled }">
          <mp-button :disabled="disabled" @click="confirm">Commit range</mp-button>
        </template>
      </mp-date-range-picker>
      <p>Committed: {{ panelValue.join(' ~ ') }}</p>
    </div>
  </div>
</template>

<style scoped>
.entry-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
