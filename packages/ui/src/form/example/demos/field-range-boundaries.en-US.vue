<script setup lang="ts">
import { ref } from 'vue'

const model = ref<{ days: [string, string]; months: [string, string]; years: [string, string] }>({
  days: ['2026-12-29', '2027-01-03'],
  months: ['2026-11', '2027-02'],
  years: ['2098', '2102'],
})
const disabledDay = (date: Date) => date.getFullYear() === 2027 && date.getMonth() === 0 && date.getDate() === 1
const disabledMonth = (date: Date) => date.getFullYear() === 2026 && date.getMonth() === 11
const disabledYear = (date: Date) => date.getFullYear() === 2100
</script>
<template>
  <mp-space direction="column" :size="16">
    <mp-form :model="model">
      <mp-form-item field="days" label="Dates across months"
        ><mp-date-range
          v-model="model.days"
          panel-type="calendar"
          value-format="YYYY-MM-DD"
          :disabled-date="disabledDay"
      /></mp-form-item>
      <mp-form-item field="months" label="Months across years"
        ><mp-date-range
          v-model="model.months"
          panel-type="calendar"
          type="month"
          value-format="YYYY-MM"
          :disabled-date="disabledMonth"
      /></mp-form-item>
      <mp-form-item field="years" label="Years across pages"
        ><mp-date-range
          v-model="model.years"
          panel-type="calendar"
          type="year"
          value-format="YYYY"
          :disabled-date="disabledYear"
      /></mp-form-item>
    </mp-form>
    <pre class="form-model-output">{{ JSON.stringify(model, null, 2) }}</pre>
  </mp-space>
</template>

<style scoped>
.form-model-output {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  max-height: 240px;
  margin: 0;
  padding: 12px;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--mp-doc-scroll-thumb, var(--mp-sys-color-border-default)) transparent;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  border-radius: 6px;
  background: var(--mp-color-fill-1);
  color: var(--mp-color-text-2);
  font-size: 12px;
  line-height: 1.6;
}

.form-model-output::-webkit-scrollbar-thumb {
  background: var(--mp-doc-scroll-thumb, var(--mp-sys-color-border-default));
}
.form-model-output::-webkit-scrollbar-thumb:active {
  background: var(--mp-doc-scroll-thumb-active, var(--mp-color-border-3));
}
.form-model-output::-webkit-scrollbar-track,
.form-model-output::-webkit-scrollbar-track-piece {
  background: transparent;
}
</style>
