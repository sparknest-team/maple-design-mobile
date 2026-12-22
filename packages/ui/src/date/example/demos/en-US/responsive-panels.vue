<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('2026-10-20 09:30:00')
const selectedRange = ref(['2026-10-20 09:30:00', '2026-10-22 18:00:00'])
const types = ['date', 'month', 'year'] as const
const shortcuts = [{ label: 'Workday this month', value: '2026-10-20 09:30:00' }]
const rangeShortcuts = [{ label: 'Workdays this month', value: ['2026-10-20 09:30:00', '2026-10-22 18:00:00'] }]
const mode = ref<'scroll' | 'page' | 'line' | 'picker'>('scroll')
const modes = ['scroll', 'page', 'line', 'picker'].map((value) => ({ label: value, value }))
</script>
<template>
  <div>
    <mp-form-item layout="vertical" size="sm" label="Interactive mode">
      <mp-radio-group v-model="mode" aria-label="Interactive mode" :options="modes" variant="enclosed" size="sm" />
    </mp-form-item>
    <section v-for="type in types" :key="type" :aria-label="'Standalone ' + type + ' picker'">
      <h4>{{ type }} · DatePicker / DateRangePicker</h4>
      <mp-date-picker :type="type" :disable-confirm="false" />
      <mp-date-range-picker :type="type" :disable-confirm="false" />
    </section>
    <section aria-label="Standalone date and time picker">
      <h4>DatePicker · Time and shortcuts</h4>
      <mp-date-picker
        v-model="selected"
        show-time
        :shortcuts="shortcuts"
        :disable-confirm="false"
        :interactive-mode="mode"
      />
    </section>
    <p role="status" aria-label="Committed date and time">{{ selected }}</p>
    <section aria-label="Standalone date and time range picker">
      <h4>DateRangePicker · Time and shortcuts</h4>
      <mp-date-range-picker
        v-model="selectedRange"
        show-time
        :shortcuts="rangeShortcuts"
        :disable-confirm="false"
        :interactive-mode="mode"
      />
    </section>
    <p role="status" aria-label="Committed date and time range">{{ selectedRange }}</p>
  </div>
</template>
