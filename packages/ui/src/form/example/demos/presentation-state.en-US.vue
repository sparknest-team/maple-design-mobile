<script setup>
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'

const form = ref()
const editMode = ref('popup')
const disabled = ref(false)
const readonly = ref(false)
const model = ref({ title: 'Original name', note: 'Original notes', department: 'dev' })

const choices = [
  { value: 'dev', label: 'Engineering' },
  { value: 'design', label: 'Design' },
]

const rules = { title: [(value) => Boolean(value) || 'Name is required'] }

const scenario = ref('success')
const scenarios = [
  { value: 'success', label: 'Saved' },
  { value: 'failure', label: 'Save failed. Draft retained.' },
  { value: 'reset', label: 'Reset form while waiting' },
  { value: 'disabled', label: 'Disable while waiting' },
  { value: 'readonly', label: 'Make read-only while waiting' },
]
const pending = shallowRef()
const result = ref('Not saved yet')
const current = computed(() => JSON.stringify(model.value))
function save(value, { signal }) {
  return new Promise((resolve, reject) => {
    const timer = { id: undefined }
    let settled = false
    const task = {
      value,
      finish(error, aborted = false) {
        if (settled) {
          return
        }
        settled = true
        clearTimeout(timer.id)
        signal.removeEventListener('abort', abort)
        if (pending.value === task) {
          pending.value = undefined
        }
        result.value = aborted
          ? 'Save canceled. The previous result will be discarded.'
          : error
            ? 'Save failed. Draft retained.'
            : 'Saved'
        if (error) {
          reject(new Error('Simulated save failed. Try again.'))
        } else {
          resolve(aborted ? false : undefined)
        }
      },
    }
    const abort = () => task.finish(false, true)
    if (signal.aborted) {
      abort()
      return
    }
    signal.addEventListener('abort', abort, { once: true })
    pending.value = task
    result.value = 'Simulating save (1.2 seconds)'
    timer.id = setTimeout(() => {
      if (scenario.value === 'reset') {
        form.value.resetFields()
      } else if (scenario.value === 'disabled') {
        disabled.value = true
      } else if (scenario.value === 'readonly') {
        readonly.value = true
      } else {
        task.finish(scenario.value === 'failure')
      }
    }, 1200)
  })
}
onBeforeUnmount(() => pending.value?.finish(false, true))
</script>
<template>
  <mp-space direction="column" align="stretch" :size="16">
    <mp-form-item layout="vertical" size="sm" label="Asynchronous save">
      <mp-radio-group
        v-model="scenario"
        aria-label="Asynchronous save"
        :options="scenarios"
        variant="enclosed"
        size="sm"
      />
    </mp-form-item>
    <mp-checkbox v-model="disabled">Disabled example</mp-checkbox>
    <mp-checkbox v-model="readonly">Read-only example</mp-checkbox>
    <p>
      Edit the name, notes or department, then save to simulate a delay of 1.2 seconds. Choose a save result or disable,
      lock or reset the form while waiting to see whether the draft is submitted.
    </p>
    <mp-form ref="form" :model="model" :edit-mode="editMode" :disabled="disabled" :readonly="readonly" :rules="rules">
      <mp-form-item field="title" label="Transaction name"
        ><mp-input v-model="model.title" :before-commit="save"
      /></mp-form-item>
      <mp-form-item field="note" label="Transaction notes"
        ><mp-textarea v-model="model.note" :before-commit="save"
      /></mp-form-item>
      <mp-form-item field="department" label="Transaction department"
        ><mp-select v-model="model.department" :options="choices" filterable :before-commit="save"
      /></mp-form-item>
    </mp-form>
    <mp-space>
      <mp-button @click="form.resetFields()">Reset state example</mp-button>
    </mp-space>
    <p role="status" aria-label="Save status">{{ result }}</p>
    <pre class="form-model-output" aria-label="Current transaction model">{{ current }}</pre>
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
