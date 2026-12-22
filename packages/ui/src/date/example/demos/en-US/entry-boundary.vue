<script setup lang="ts">
import { ref } from 'vue'

const limited = ref(true)
const fieldValue = ref<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>(
  '2025-02-12',
)
const panelValue = ref<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>(
  '2025-02-12',
)
const week = ref<0 | 1 | 6>(1)
const mode = ref<'picker' | 'scroll' | 'page'>('scroll')
</script>

<template>
  <div class="entry-demo">
    <p>Limit selectable dates to February 2025; removing limits does not change the existing selection.</p>
    <mp-button @click="limited = !limited">{{ limited ? 'Remove limits' : 'Apply limits' }}</mp-button>
    <p>The root interactive-mode selects the view. Nested date-picker-props only configures calendar appearance.</p>
    <mp-radio-group
      v-model="mode"
      variant="enclosed"
      size="sm"
      aria-label="Interactive mode"
      :options="[
        { label: 'Wheel', value: 'picker' },
        { label: 'Scroll calendar', value: 'scroll' },
        { label: 'Paged calendar', value: 'page' },
      ]"
    />
    <p>Changing the first weekday updates both headers and date columns, without changing the selection.</p>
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
      <p>Field: input and popup ownership; use date-picker-props for presentation.</p>
      <mp-date
        v-model="fieldValue"
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        :interactive-mode="mode"
        :date-picker-props="{ dayStartOfWeek: week }"
        placeholder="Select date"
      />
    </div>
    <div>
      <p>Panel: embedded directly, without open or popup-container.</p>
      <mp-date-picker
        v-model="panelValue"
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        :interactive-mode="mode"
        :day-start-of-week="week"
        :disable-confirm="false"
      />
      <p>Committed: {{ panelValue }}</p>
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
