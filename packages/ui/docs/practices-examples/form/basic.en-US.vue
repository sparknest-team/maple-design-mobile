<script setup>
import { ref, reactive, toRef, watch, onMounted } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  Cell as MpCell,
  Checkbox as MpCheckbox,
  Date as MpDate,
  Form as MpForm,
  FormItem as MpFormItem,
  Grid as MpGrid,
  GridItem as MpGridItem,
  Input as MpInput,
  InputNumber as MpInputNumber,
  LocaleProvider as MpLocaleProvider,
  PageHeader as MpPageHeader,
  Result as MpResult,
  Select as MpSelect,
  Space as MpSpace,
  Step as MpStep,
  Steps as MpSteps,
  Textarea as MpTextarea,
} from '@maple-design/ui-vue'
import '@maple-design/ui-vue/style'

const day = (offset) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function initialProjects() {
  return [
    ['Service portal upgrade', 'Product team', 'Engineering', 48000, 3, 5, 'High'],
    ['Brand refresh', 'Design team', 'Design', 26000, 0, 12, 'Normal'],
    ['Equipment inspection', 'Operations team', 'Operations', 18000, 2, -1, 'High'],
    ['Mobile usability review', 'Engineering team', 'Engineering', 12000, 4, -2, 'Normal'],
    ['Design asset inventory', 'Design team', 'Design', 8000, 3, 8, 'Normal'],
    ['Quarterly service review', 'Operations team', 'Operations', 6000, 0, 15, 'Normal'],
  ].map(([name, owner, category, budget, completed, due, priority], index) => ({
    key: `P-${1001 + index}`,
    name,
    owner,
    category,
    budget,
    priority,
    description: `${name} covers requirements, delivery and acceptance. Follow the checklist and record progress in the activity log.`,
    startDate: day(-8),
    dueDate: day(due),
    archived: false,
    tasks: ['Requirements', 'Planning', 'Delivery', 'Acceptance'].map((title, i) => ({
      key: `task-${i}`,
      title,
      done: i < completed,
    })),
    progress: completed * 25,
    status: completed === 4 ? 'Completed' : completed ? 'In progress' : 'Not started',
  }))
}

function projectError(project) {
  if (!project.name?.trim() || !project.owner?.trim()) {
    return 'Enter a project name and an owner.'
  }
  if (!Number.isFinite(Number(project.budget)) || Number(project.budget) < 0) {
    return 'Budget must be a non-negative amount.'
  }
  if (project.startDate && project.dueDate && project.startDate > project.dueDate) {
    return 'The due date cannot precede the start date.'
  }
  return ''
}

const storageKey = 'maple-english-practices-v1'

const sample = reactive({
  rows: initialProjects(),
  favorites: [],
  activity: [],
  savedDraft: null,
  latest: null,
})

onMounted(() => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey))
    if (Array.isArray(saved?.rows) && Array.isArray(saved.activity) && Array.isArray(saved.favorites)) {
      Object.assign(sample, saved)
    }
  } catch {
    /* The demo also works with in-memory data. */
  }
  watch(
    sample,
    () => {
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(sample))
      } catch {
        /* Continue in memory if storage is unavailable. */
      }
    },
    { flush: 'sync' },
  )
})

const rows = toRef(sample, 'rows')

const activity = toRef(sample, 'activity')

const savedDraft = toRef(sample, 'savedDraft')

const latest = toRef(sample, 'latest')

function record(project, text) {
  activity.value.unshift({
    key: `event-${Date.now()}-${activity.value.length}`,
    project,
    text,
    at: new Date().toISOString(),
  })
  activity.value = activity.value.slice(0, 100)
}

function saveProject(payload, id) {
  if (projectError(payload)) {
    return null
  }
  const fields = {
    name: payload.name.trim(),
    owner: payload.owner.trim(),
    category: payload.category,
    budget: Number(payload.budget),
    description: payload.description || '',
    priority: payload.priority || 'Normal',
    startDate: payload.startDate || '',
    dueDate: payload.dueDate || '',
  }
  let row = rows.value.find((item) => item.key === id)
  if (id && !row) {
    return null
  }
  if (row) {
    Object.assign(row, fields)
    record(row.key, `Updated project: ${row.name}`)
  } else {
    row = {
      ...fields,
      key: `P-${Math.max(1006, ...rows.value.map((item) => Number(item.key.slice(2)))) + 1}`,
      status: 'Not started',
      progress: 0,
      archived: false,
      tasks: ['Requirements', 'Planning', 'Delivery', 'Acceptance'].map((title, i) => ({
        key: `task-${i}`,
        title,
        done: false,
      })),
    }
    rows.value.unshift(row)
    latest.value = row.key
    record(row.key, `Created project: ${row.name}`)
  }
  return row
}

const categories = ['Engineering', 'Design', 'Operations'].map((value) => ({
  value,
  label: value,
}))

const priorities = ['Normal', 'High', 'Urgent'].map((value) => ({
  value,
  label: value,
}))

const fresh = () => ({
  name: '',
  owner: '',
  category: 'Engineering',
  priority: 'Normal',
  budget: 0,
  startDate: day(0),
  dueDate: day(7),
  description: '',
})

const draft = ref(fresh())

function href(page, query = {}) {
  const prefix = typeof window === 'undefined' ? '' : (window.location.pathname.match(/^(.*?)\/en-US\//)?.[1] ?? '')
  const path = prefix + '/en-US/practice' + page[0].toUpperCase() + page.slice(1) + '/'
  const search = new URLSearchParams(query).toString()
  return path + (search ? '?' + search : '')
}

function go(page, query) {
  window.location.assign(href(page, query))
}

const required = [(value) => !!value?.trim() || 'This field is required.']

const money = (value) => Number(value).toLocaleString('en-US', { maximumFractionDigits: 2 })

const step = ref(0)

const failNext = ref(false)

const committed = ref(null)

const formMessage = ref(
  savedDraft.value
    ? 'A saved draft is available. Restore it to continue.'
    : 'Enter the project information, set a schedule and budget, then review your request.',
)

onMounted(() => {
  if (savedDraft.value) {
    formMessage.value = 'A saved draft is available. Restore it to continue.'
  }
})
function next({ errors } = {}) {
  if (errors) {
    formMessage.value = 'Complete the required fields.'
    return
  }
  if (step.value === 1 && projectError(draft.value)) {
    formMessage.value = projectError(draft.value)
    return
  }
  step.value++
  formMessage.value =
    step.value === 2 ? 'Review your request. You can still go back and edit it.' : 'Set the project schedule.'
}

function saveDraft() {
  savedDraft.value = JSON.parse(JSON.stringify(draft.value))
  formMessage.value = 'Draft saved. Return to this page or refresh this tab to restore it.'
}

function restoreDraft() {
  if (savedDraft.value) {
    draft.value = JSON.parse(JSON.stringify(savedDraft.value))
    step.value = 0
    formMessage.value = 'Your saved draft has been restored.'
  }
}

function submit() {
  if (failNext.value) {
    failNext.value = false
    formMessage.value = 'Save failed. Your entries are still here. Retry to submit the request.'
    return
  }
  const row = saveProject(draft.value)
  if (!row) {
    formMessage.value = projectError(draft.value)
    return
  }
  committed.value = row
  savedDraft.value = null
  step.value = 3
  formMessage.value = 'Project created. Open it in the list, cards or dashboard.'
}

function resetForm() {
  step.value = 0
  draft.value = fresh()
  committed.value = null
  failNext.value = false
  formMessage.value = 'Form cleared. Existing projects are unchanged.'
}
</script>
<template>
  <mp-locale-provider locale="en-US">
    <mp-space class="practice-page" direction="column" block size="lg"
      ><mp-page-header
        title="New project request"
        subtitle="Project information → Plan and budget → Review → Complete"
        :show-back="false"
        ><template #extra
          ><mp-space wrap><mp-button @click="resetForm">Clear form</mp-button></mp-space></template
        ></mp-page-header
      ><mp-space wrap size="sm"
        ><mp-button @click="go('dashboard')">Dashboard</mp-button><mp-button @click="go('list')">Project list</mp-button
        ><mp-button @click="go('card')">Card view</mp-button
        ><mp-button status="primary" @click="go('form')">New request</mp-button></mp-space
      ><mp-card
        ><mp-steps :model-value="step + 1"
          ><mp-step>Project information</mp-step><mp-step>Plan and budget</mp-step><mp-step>Review</mp-step
          ><mp-step>Complete</mp-step></mp-steps
        ></mp-card
      ><mp-card v-if="step === 0" title="Project information"
        ><mp-form :model="draft" layout="vertical" @submit="next"
          ><mp-grid :cols="{ xs: 1, md: 2 }" :col-gap="16" :row-gap="8"
            ><mp-grid-item
              ><mp-form-item label="Project name" field="name" :rules="required" feedback
                ><mp-input
                  v-model="draft.name"
                  edit-mode="direct"
                  placeholder="Project name" /></mp-form-item></mp-grid-item
            ><mp-grid-item
              ><mp-form-item label="Owner" field="owner" :rules="required" feedback
                ><mp-input v-model="draft.owner" edit-mode="direct" placeholder="Owner" /></mp-form-item></mp-grid-item
            ><mp-grid-item
              ><mp-form-item label="Category" field="category"
                ><mp-select
                  v-model="draft.category"
                  :options="categories"
                  edit-mode="popup" /></mp-form-item></mp-grid-item
            ><mp-grid-item
              ><mp-form-item label="Priority" field="priority"
                ><mp-select
                  v-model="draft.priority"
                  :options="priorities"
                  edit-mode="popup" /></mp-form-item></mp-grid-item></mp-grid
          ><mp-space wrap
            ><mp-button html-type="submit" status="primary">Next: plan and budget</mp-button
            ><mp-button @click="saveDraft">Save draft</mp-button
            ><mp-button :disabled="!savedDraft" @click="restoreDraft">Restore draft</mp-button></mp-space
          ></mp-form
        ></mp-card
      ><mp-card v-else-if="step === 1" title="Plan and budget"
        ><mp-form :model="draft" layout="vertical" @submit="next"
          ><mp-grid :cols="{ xs: 1, md: 2 }" :col-gap="16" :row-gap="8"
            ><mp-grid-item
              ><mp-form-item label="Start date" field="startDate"
                ><mp-date
                  v-model="draft.startDate"
                  value-format="YYYY-MM-DD"
                  edit-mode="popup" /></mp-form-item></mp-grid-item
            ><mp-grid-item
              ><mp-form-item label="Due date" field="dueDate"
                ><mp-date
                  v-model="draft.dueDate"
                  value-format="YYYY-MM-DD"
                  edit-mode="popup" /></mp-form-item></mp-grid-item
            ><mp-grid-item
              ><mp-form-item label="Project budget (CNY)" field="budget"
                ><mp-input-number
                  v-model="draft.budget"
                  :min="0"
                  :precision="2"
                  edit-mode="direct" /></mp-form-item></mp-grid-item></mp-grid
          ><mp-form-item label="Description" field="description"
            ><mp-textarea
              v-model="draft.description"
              edit-mode="direct"
              placeholder="Goals, deliverables and acceptance criteria" /></mp-form-item
          ><mp-space wrap
            ><mp-button html-type="submit" status="primary">Next: review</mp-button
            ><mp-button @click="step = 0">Back</mp-button><mp-button @click="saveDraft">Save draft</mp-button></mp-space
          ></mp-form
        ></mp-card
      ><mp-card v-else-if="step === 2" title="Review your request"
        ><mp-space direction="column" block
          ><mp-cell>Project: {{ draft.name }} · Owner: {{ draft.owner }}</mp-cell
          ><mp-cell
            >Category: {{ draft.category }} · Priority: {{ draft.priority }} · Budget:
            {{ money(draft.budget) }} CNY</mp-cell
          ><mp-cell>Schedule: {{ draft.startDate || 'Unscheduled' }} to {{ draft.dueDate || 'Unscheduled' }}</mp-cell
          ><mp-cell>Description: {{ draft.description || 'Not provided' }}</mp-cell
          ><mp-checkbox v-model="failNext">Simulate a failed submission</mp-checkbox
          ><mp-space wrap
            ><mp-button status="primary" @click="submit">{{
              formMessage.includes('failed') ? 'Retry submission' : 'Create project'
            }}</mp-button
            ><mp-button @click="step = 0">Back to edit</mp-button></mp-space
          ></mp-space
        ></mp-card
      ><mp-card v-else
        ><mp-result status="success" title="Project created" :subtitle="committed.key + ' · ' + committed.name"
          ><template #extra
            ><mp-space wrap
              ><mp-button status="primary" @click="go('detail', { project: committed.key })"
                >View project details</mp-button
              ><mp-button @click="go('list')">Back to project list</mp-button
              ><mp-button @click="resetForm">Create another</mp-button></mp-space
            ></template
          ></mp-result
        ></mp-card
      ><mp-cell role="status" aria-live="polite">{{ formMessage }}</mp-cell></mp-space
    >
  </mp-locale-provider>
</template>
<style scoped>
.practice-page {
  width: 100%;
  min-width: 0;
}
.practice-page :deep(.mp-grid-item) {
  min-width: 0;
}
.practice-page :deep(.mp-grid) {
  width: 100%;
}
.practice-page :deep(.mp-space__item) {
  min-width: 0;
}
</style>
