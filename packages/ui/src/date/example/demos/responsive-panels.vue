<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('2026-10-20 09:30:00')
const selectedRange = ref(['2026-10-20 09:30:00', '2026-10-22 18:00:00'])
const types = ['date', 'month', 'year'] as const
const shortcuts = [{ label: '本月工作日', value: '2026-10-20 09:30:00' }]
const rangeShortcuts = [{ label: '本月工作日范围', value: ['2026-10-20 09:30:00', '2026-10-22 18:00:00'] }]
const mode = ref<'scroll' | 'page' | 'line' | 'picker'>('scroll')
const modes = ['scroll', 'page', 'line', 'picker'].map((value) => ({ label: value, value }))
</script>
<template>
  <div>
    <mp-form-item layout="vertical" size="sm" label="独立面板交互模式">
      <mp-radio-group v-model="mode" aria-label="独立面板交互模式" :options="modes" variant="enclosed" size="sm" />
    </mp-form-item>
    <section v-for="type in types" :key="type" :aria-label="'独立 ' + type + ' 面板'">
      <h4>{{ type }} · DatePicker / DateRangePicker</h4>
      <mp-date-picker :type="type" :disable-confirm="false" />
      <mp-date-range-picker :type="type" :disable-confirm="false" />
    </section>
    <section aria-label="独立日期时间面板">
      <h4>DatePicker · 时间与快捷项</h4>
      <mp-date-picker
        v-model="selected"
        show-time
        :shortcuts="shortcuts"
        :disable-confirm="false"
        :interactive-mode="mode"
      />
    </section>
    <p role="status" aria-label="独立日期时间已提交">{{ selected }}</p>
    <section aria-label="独立日期时间范围面板">
      <h4>DateRangePicker · 时间与快捷项</h4>
      <mp-date-range-picker
        v-model="selectedRange"
        show-time
        :shortcuts="rangeShortcuts"
        :disable-confirm="false"
        :interactive-mode="mode"
      />
    </section>
    <p role="status" aria-label="独立日期时间范围已提交">{{ selectedRange }}</p>
  </div>
</template>
