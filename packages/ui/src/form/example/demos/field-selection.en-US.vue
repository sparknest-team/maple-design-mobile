<script setup>
import { ref, watch } from 'vue'

const editMode = ref('popup')
const presentations = ['direct', 'popup'].map((value) => ({ value, label: value }))
const devices = [
  {
    isGroup: true,
    label: 'Frequently used devices',
    options: [
      { value: 'laptop', label: 'Laptop' },
      { value: 'phone', label: 'Phone' },
      { value: 'tablet', label: 'Tablet' },
    ],
  },
  {
    isGroup: true,
    label: 'Other devices',
    options: [
      { value: 'desktop', label: 'Desktop workstation' },
      { value: 'watch', label: 'Smartwatch (unavailable)', disabled: true },
    ],
  },
]
const people = [
  { value: 'lin', label: 'Alex · Engineering' },
  { value: 'chen', label: 'Chen Chen · Design' },
  { value: 'zhou', label: 'Ning Zhou · Operations' },
]
const suggestions = [
  {
    isGroup: true,
    label: 'Engineering team',
    options: [{ value: 'Engineering' }, { value: 'Engineering platform' }, { value: 'Engineering infrastructure' }],
  },
  {
    isGroup: true,
    label: 'Partner team',
    options: [{ value: 'Design' }, { value: 'Operations' }, { value: 'Archive team', disabled: true }],
  },
]
const model = ref({
  device: 'laptop',
  devices: ['laptop', 'phone'],
  keyword: 'Engineering',
  person: 'lin',
})
</script>

<template>
  <mp-space direction="column" align="stretch" :size="16">
    <mp-form-item layout="vertical" size="sm" label="Field presentation">
      <mp-radio-group
        v-model="editMode"
        aria-label="Field presentation"
        :options="presentations"
        variant="enclosed"
        size="sm"
      />
    </mp-form-item>
    <mp-form :model="model" :edit-mode="editMode">
      <mp-form-item field="device" label="Select one device"
        ><mp-select v-model="model.device" :options="devices" filterable
      /></mp-form-item>
      <mp-form-item field="devices" label="Select multiple devices"
        ><mp-select v-model="model.devices" :options="devices" multiple filterable :limit="3"
      /></mp-form-item>
      <mp-form-item field="keyword" label="Autocomplete"
        ><mp-auto-complete
          v-model="model.keyword"
          :options="suggestions"
          clearable
          placeholder="Enter or select a team"
      /></mp-form-item>
      <mp-form-item field="person" label="Staff (Select)"
        ><mp-select
          v-model="model.person"
          :options="people"
          :show-extra-options="false"
          filterable
          clearable
          placeholder="Search people"
      /></mp-form-item>
    </mp-form>
    <pre class="form-model-output" aria-label="Current model">{{ JSON.stringify(model, null, 2) }}</pre>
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
  background: var(--mp-sys-color-surface-muted);
  color: var(--mp-sys-color-content-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.form-model-output::-webkit-scrollbar-thumb {
  background: var(--mp-doc-scroll-thumb, var(--mp-sys-color-border-default));
}
.form-model-output::-webkit-scrollbar-thumb:active {
  background: var(--mp-doc-scroll-thumb-active, var(--mp-sys-color-border-emphasis));
}
.form-model-output::-webkit-scrollbar-track,
.form-model-output::-webkit-scrollbar-track-piece {
  background: transparent;
}
</style>
