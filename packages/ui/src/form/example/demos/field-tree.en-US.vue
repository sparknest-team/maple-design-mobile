<script setup>
import { ref } from 'vue'

const editMode = ref('popup')
const presentations = ['direct', 'popup'].map((value) => ({ value, label: value }))
const regions = [
  {
    label: 'East China',
    value: 'east',
    children: [
      { label: 'Shanghai', value: 'shanghai' },
      {
        label: 'Zhejiang',
        value: 'zhejiang',
        children: [
          { label: 'Hangzhou', value: 'hangzhou' },
          { label: 'Ningbo', value: 'ningbo' },
        ],
      },
    ],
  },
  {
    label: 'North China',
    value: 'north',
    children: [
      { label: 'Beijing', value: 'beijing' },
      { label: 'Tianjin', value: 'tianjin' },
    ],
  },
  { label: 'South China (unavailable)', value: 'south', disabled: true },
]
const model = ref({
  regions: ['shanghai', 'hangzhou'],
  region: 'shanghai',
  tree: 'shanghai',
  trees: ['shanghai', 'hangzhou'],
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
      <mp-form-item field="region" label="Region"
        ><mp-cascader v-model="model.region" :options="regions" filterable
      /></mp-form-item>
      <mp-form-item field="regions" label="Select multiple regions"
        ><mp-cascader v-model="model.regions" :options="regions" multiple filterable show-path-label
      /></mp-form-item>
      <mp-form-item field="tree" label="Tree options (Cascader)"
        ><mp-cascader v-model="model.tree" :options="regions" filterable show-path-label
      /></mp-form-item>
      <mp-form-item field="trees" label="Multiple tree selections (Cascader)"
        ><mp-cascader v-model="model.trees" :options="regions" multiple filterable show-path-label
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
