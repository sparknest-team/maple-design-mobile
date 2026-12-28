<script setup>
import { ref } from 'vue'

const editMode = ref('popup')
const presentations = ['direct', 'popup'].map((value) => ({ value, label: value }))
const model = ref({
  name: 'Form input example',
  notes: 'Each field inherits the display and trigger settings above.',
  count: 3,
  code: '123456',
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
      <mp-form-item field="name" label="Single-line text"><mp-input v-model="model.name" /></mp-form-item>
      <mp-form-item field="notes" label="Multiline text"><mp-textarea v-model="model.notes" /></mp-form-item>
      <mp-form-item field="count" label="Quantity"
        ><mp-input-number v-model="model.count" :min="0" :max="100"
      /></mp-form-item>
      <mp-form-item field="code" label="verification code"
        ><mp-verification-code v-model="model.code" :length="6"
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
