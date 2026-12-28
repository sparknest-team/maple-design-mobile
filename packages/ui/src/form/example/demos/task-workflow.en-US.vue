<script setup>
import { computed, onBeforeUnmount, onDeactivated, ref } from 'vue'

const fresh = () => ({ title: '', department: 'ops', priority: 'normal' })
const draft = ref(fresh())
const saved = ref(null)
const stage = ref('edit')
const message = ref('Enter a task to continue, or submit an empty form to see validation.')
const busy = ref(false)
const failNext = ref(false)
const formRef = ref()
const rules = [(value) => !!value?.trim() || 'Enter task name']
const departments = [
  { value: 'ops', label: 'Operations department' },
  { value: 'dev', label: 'Engineering' },
  { value: 'design', label: 'Design' },
]
const priorities = [
  { value: 'normal', label: 'Normal' },
  { value: 'urgent', label: 'Urgent' },
]
const departmentLabel = computed(() => departments.find((item) => item.value === draft.value.department)?.label)
let timer
let epoch = 0
function cancelPending() {
  epoch++
  clearTimeout(timer)
  busy.value = false
}
onBeforeUnmount(cancelPending)
onDeactivated(cancelPending)
function review({ errors }) {
  if (errors) {
    message.value = 'Complete the required fields to submit the task.'
    return
  }
  stage.value = 'review'
  message.value = 'Review the details and confirm. Returning to edit preserves the last submission.'
}
function submit() {
  if (busy.value) {
    return
  }
  const current = ++epoch
  const snapshot = { ...draft.value }
  const shouldFail = failNext.value
  failNext.value = false
  busy.value = true
  message.value = 'Saving locally…'
  timer = setTimeout(() => {
    if (current !== epoch) {
      return
    }
    busy.value = false
    if (shouldFail) {
      message.value = 'Could not save. Your draft is available. Click “Retry”.'
      return
    }
    saved.value = snapshot
    stage.value = 'done'
    message.value = 'Submitted. Task record created.'
  }, 500)
}
function reset() {
  cancelPending()
  draft.value = fresh()
  saved.value = null
  stage.value = 'edit'
  failNext.value = false
  message.value = 'Reset. Try the example again.'
  formRef.value?.clearValidate()
}
function fill() {
  draft.value = { title: 'Inspect showroom equipment', department: 'ops', priority: 'urgent' }
  formRef.value?.clearValidate()
}
</script>
<template>
  <section class="workflow-demo" aria-label="Inspection workflow">
    <ol class="workflow-demo__steps" aria-label="Task workflow">
      <li :aria-current="stage === 'edit' ? 'step' : undefined">01 Input and validation</li>
      <li :aria-current="stage === 'review' ? 'step' : undefined">02 Review and submit</li>
      <li :aria-current="stage === 'done' ? 'step' : undefined">03 Results and records</li>
    </ol>
    <mp-form v-if="stage === 'edit'" ref="formRef" :model="draft" layout="vertical" @submit="review">
      <mp-form-item label="Task name" field="title" :rules="rules" feedback
        ><mp-input v-model="draft.title" edit-mode="direct" placeholder="Example: Inspect showroom equipment"
      /></mp-form-item>
      <mp-form-item label="Responsible department" field="department"
        ><mp-select v-model="draft.department" :options="departments" edit-mode="popup"
      /></mp-form-item>
      <mp-form-item label="Task priority" field="priority"
        ><mp-select v-model="draft.priority" :options="priorities" edit-mode="popup"
      /></mp-form-item>
      <mp-space wrap
        ><mp-button html-type="submit" status="primary">Validate and preview</mp-button
        ><mp-button @click="fill">Fill with sample data</mp-button></mp-space
      >
    </mp-form>
    <div v-else-if="stage === 'review'">
      <h4>Confirm inspection task</h4>
      <dl>
        <dt>Task</dt>
        <dd>{{ draft.title }}</dd>
        <dt>Department</dt>
        <dd>{{ departmentLabel }}</dd>
        <dt>Priority</dt>
        <dd>{{ draft.priority === 'urgent' ? 'Urgent' : 'Normal' }}</dd>
      </dl>
      <mp-checkbox v-model="failNext" :disabled="busy">Simulate next save failure (local)</mp-checkbox>
      <mp-space wrap
        ><mp-button status="primary" :loading="busy" :disabled="busy" @click="submit">{{
          message.includes('Save failed') ? 'Retry submission' : 'Confirm submission'
        }}</mp-button
        ><mp-button :disabled="busy" @click="stage = 'edit'">Back to editing</mp-button></mp-space
      >
    </div>
    <div v-else>
      <h4>Task created</h4>
      <p>{{ saved.title }} · {{ saved.priority === 'urgent' ? 'Handle urgently' : 'Default handler' }}</p>
      <mp-button @click="stage = 'edit'">Continue editing</mp-button>
    </div>
    <p role="status" aria-live="polite">{{ message }}</p>
    <mp-collapse>
      <mp-collapse-item title="View submitted records" name="saved">
        <pre>{{
          saved
            ? JSON.stringify(saved, null, 2)
            : 'No records yet. A failed validation, edit or unsuccessful save does not create a record.'
        }}</pre>
      </mp-collapse-item>
    </mp-collapse>
    <mp-button @click="reset">Try again</mp-button>
    <small>This demo saves locally and shows how to combine validation, confirmation, saving and recovery.</small>
  </section>
</template>
<style scoped>
.workflow-demo {
  width: 100%;
  min-width: 0;
}
.workflow-demo__steps {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  list-style: none;
  padding: 0;
}
.workflow-demo__steps li {
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--mp-sys-color-surface-muted);
}
.workflow-demo__steps [aria-current] {
  color: var(--mp-sys-color-content-brand);
  font-weight: 700;
}
.workflow-demo dl {
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: 8px;
}
.workflow-demo dd {
  margin: 0;
  overflow-wrap: anywhere;
}
.workflow-demo pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.workflow-demo small {
  display: block;
  margin-top: 12px;
  color: var(--mp-sys-color-content-secondary);
}
</style>
