<script setup>
import { computed, ref } from 'vue'

const editMode = ref('popup')
const readPretty = ref(false)
const layout = ref('horizontal')
const layoutOptions = ['vertical', 'horizontal', 'inline'].map((value) => ({ label: value, value }))

const options = ref([
  { value: 1, label: 'Engineering equipment' },
  { value: 2, label: 'Design equipment' },
  { value: 3, label: 'Operations equipment' },
])
const form = ref({
  name: 'Confirm to save by default',
  deviceIds: [2],
  note: 'This field always uses direct editing.',
  summary: 'Read-only display',
})
const status = ref('')

const modeOptions = ['direct', 'popup'].map((value) => ({ label: value, value }))
const committed = computed(() => JSON.stringify(form.value))
const presentationHint = computed(() =>
  readPretty.value
    ? 'Shows saved values. The field override below direct”Valid readPretty=false Keep editable.'
    : editMode.value === 'direct'
      ? 'Edit to update the model immediately. Selecting a device requires no extra confirmation.'
      : 'Open the editor to make changes. Confirm to update the model or cancel to discard.',
)
</script>
<template>
  <mp-space direction="column" align="stretch" :size="16">
    <mp-form-item layout="vertical" size="sm" label="Form Presentation">
      <mp-radio-group
        v-model="editMode"
        aria-label="Form Presentation"
        :options="modeOptions"
        variant="enclosed"
        size="sm"
      />
    </mp-form-item>
    <mp-form-item layout="vertical" size="sm" label="layout">
      <mp-radio-group v-model="layout" aria-label="layout" :options="layoutOptions" variant="enclosed" size="sm" />
    </mp-form-item>
    <mp-space wrap>
      <mp-checkbox v-model="readPretty">Reading readPretty</mp-checkbox>
    </mp-space>
    <p>
      {{ presentationHint }}<br />The first two inherit Form presentation. The last two examples override individual
      fields.
    </p>
    <mp-form
      :layout="layout"
      :model="form"
      :edit-mode="editMode"
      :read-pretty="readPretty"
      @submit-success="status = 'Form submitted'"
      @submit-failed="status = 'Finish editing or correct the validation errors.'"
    >
      <mp-form-item field="name" label="Name" :rules="[(value) => Boolean(value) || 'Name cannot be empty']">
        <mp-input v-model="form.name" placeholder="Enter name" clearable />
      </mp-form-item>
      <mp-form-item field="deviceIds" label="Device" :rules="[(value) => value.length > 0 || 'Select a device']">
        <mp-select
          v-model="form.deviceIds"
          :options="options"
          multiple
          filterable
          :limit="3"
          placeholder="Search devices"
        />
      </mp-form-item>
      <mp-form-item field="note" label="Field override direct" edit-mode="direct" :read-pretty="false">
        <mp-input v-model="form.note" />
      </mp-form-item>
      <mp-form-item field="summary" label="Fixed readPretty" read-pretty>
        <mp-input v-model="form.summary" />
      </mp-form-item>
      <mp-button html-type="submit">Submit form</mp-button>
    </mp-form>
    <pre class="form-model-output" role="status">Current model: {{ committed }}</pre>
    <p v-if="status" role="status">{{ status }}</p>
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
