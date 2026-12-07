<script setup>
import { ref, computed, reactive, toRef, watch, onMounted } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  Cell as MpCell,
  Checkbox as MpCheckbox,
  Date as MpDate,
  Dialog as MpDialog,
  Empty as MpEmpty,
  Form as MpForm,
  FormItem as MpFormItem,
  Grid as MpGrid,
  GridItem as MpGridItem,
  Input as MpInput,
  InputNumber as MpInputNumber,
  LocaleProvider as MpLocaleProvider,
  PageHeader as MpPageHeader,
  Progress as MpProgress,
  Result as MpResult,
  Select as MpSelect,
  Space as MpSpace,
  Step as MpStep,
  Steps as MpSteps,
  TabPane as MpTabPane,
  Tabs as MpTabs,
  Tag as MpTag,
  Textarea as MpTextarea,
} from '@maple-design/ui-vue'
import '@maple-design/ui-vue/style'

const day = (offset) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const clone = (value) => JSON.parse(JSON.stringify(value))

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

const favorites = toRef(sample, 'favorites')

const activity = toRef(sample, 'activity')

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

function deliverProject(row) {
  row.tasks.forEach((task) => {
    task.done = true
  })
  row.status = 'Completed'
  row.progress = 100
  record(row.key, `Project delivered: ${row.name}`)
}

function setArchived(ids, archived = true) {
  rows.value
    .filter((row) => ids.includes(row.key))
    .forEach((row) => {
      row.archived = archived
      record(row.key, `${archived ? 'Archived' : 'Restored'} project: ${row.name}`)
    })
}

function toggleTask(row, key, done) {
  const task = row.tasks.find((item) => item.key === key)
  if (!task) {
    return
  }
  task.done = done
  row.progress = Math.round((row.tasks.filter((item) => item.done).length / row.tasks.length) * 100)
  row.status = row.progress === 100 ? 'Completed' : row.progress ? 'In progress' : 'Not started'
  record(row.key, `${done ? 'Complete' : 'Reopen'}task: ${task.title}`)
}

function recordNote(row, text) {
  const value = text.trim()
  if (!value) {
    return false
  }
  record(row.key, `Update: ${value}`)
  return true
}

const query = ref({
  keyword: '',
  status: 'All',
  category: 'All',
  archived: false,
  favorites: false,
})

const applied = ref({ ...query.value })

const current = ref(1)

const selected = ref([])

const notice = ref("Pages share this tab's data, including after a refresh.")

const categories = ['Engineering', 'Design', 'Operations'].map((value) => ({
  value,
  label: value,
}))

const priorities = ['Normal', 'High', 'Urgent'].map((value) => ({
  value,
  label: value,
}))

const projects = computed(() => rows.value.filter((row) => !row.archived))

const filtered = computed(() =>
  rows.value.filter(
    (row) =>
      Boolean(row.archived) === applied.value.archived &&
      (!applied.value.keyword ||
        `${row.key} ${row.name} ${row.owner} ${row.category}`
          .toLowerCase()
          .includes(applied.value.keyword.toLowerCase())) &&
      (applied.value.status === 'All' || row.status === applied.value.status) &&
      (applied.value.category === 'All' || row.category === applied.value.category) &&
      (!applied.value.favorites || favorites.value.includes(row.key)),
  ),
)

const createOpen = ref(false)

const archiveOpen = ref(false)

const editingKey = ref(null)

const pendingArchive = ref([])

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

function search() {
  applied.value = { ...query.value, keyword: query.value.keyword.trim() }
  current.value = 1
  selected.value = []
  notice.value = `Matching projects: ${filtered.value.length}.`
}

function clear() {
  query.value = {
    keyword: '',
    status: 'All',
    category: 'All',
    archived: false,
    favorites: false,
  }
  search()
}

function finish(row) {
  deliverProject(row)
  notice.value = `‘${row.name}’ is complete. Metrics and details are up to date.`
}

function startEdit(row) {
  editingKey.value = row.key
  draft.value = clone(row)
  createOpen.value = true
}

function create({ errors } = {}) {
  if (errors || projectError(draft.value)) {
    notice.value = errors ? 'Check the required fields.' : projectError(draft.value)
    return null
  }
  const row = saveProject(draft.value, editingKey.value)
  if (!row) {
    return null
  }
  const editing = Boolean(editingKey.value)
  createOpen.value = false
  clear()
  notice.value = `${editing ? 'Saved' : 'Created'} ${row.name}.`
  return row
}

function requestArchive(ids) {
  pendingArchive.value = ids
  archiveOpen.value = true
}

function confirmArchive() {
  setArchived(pendingArchive.value)
  selected.value = []
  archiveOpen.value = false
  notice.value = 'Projects archived. Use the archive filter to restore them.'
}

function restore(row) {
  setArchived([row.key], false)
  notice.value = `Restored ${row.name}.`
}

const params = ref({})

onMounted(() => {
  params.value = Object.fromEntries(new URLSearchParams(window.location.search))
})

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

const project = computed(() => rows.value.find((row) => row.key === (params.value.project || projects.value[0]?.key)))

const noteText = ref('')

const projectEvents = computed(() => activity.value.filter((event) => event.project === project.value?.key))

const info = computed(() =>
  project.value
    ? [
        { label: 'Project ID', value: project.value.key },
        { label: 'Owner', value: project.value.owner },
        { label: 'Category', value: project.value.category },
        { label: 'Priority', value: project.value.priority },
        { label: 'Start date', value: project.value.startDate },
        { label: 'Due date', value: project.value.dueDate },
        { label: 'Budget', value: money(project.value.budget) + ' CNY' },
        { label: 'Current status', value: project.value.archived ? 'Archived' : project.value.status },
      ]
    : [],
)

function addNote() {
  if (recordNote(project.value, noteText.value)) {
    noteText.value = ''
    notice.value = 'Update added to the project history and dashboard.'
  }
}

const timeLabel = (value) => new Date(value).toLocaleString('en-US')
</script>
<template>
  <mp-locale-provider locale="en-US">
    <mp-space class="practice-page" direction="column" block size="lg"
      ><mp-result
        v-if="!project"
        status="404"
        title="Project not found"
        subtitle="The workspace may have been reset, or the project ID may be invalid."
        ><template #extra><mp-button @click="go('list')">Back to project list</mp-button></template></mp-result
      ><template v-else
        ><mp-page-header
          title="Project details"
          subtitle="Project details, tasks and activity stay in sync across pages"
          :show-back="false"
          ><template #extra
            ><mp-space wrap
              ><mp-button v-if="!project.archived" @click="startEdit(project)">Edit project</mp-button
              ><mp-button
                v-if="!project.archived"
                :disabled="project.status === 'Completed'"
                status="primary"
                @click="finish(project)"
                >Mark delivered</mp-button
              ><mp-button v-if="project.archived" @click="restore(project)">Restore project</mp-button
              ><mp-button v-else @click="requestArchive([project.key])">Archive project</mp-button></mp-space
            ></template
          ></mp-page-header
        ><mp-space wrap size="sm"
          ><mp-button @click="go('dashboard')">Dashboard</mp-button
          ><mp-button @click="go('list')">Project list</mp-button><mp-button @click="go('card')">Card view</mp-button
          ><mp-button status="primary" @click="go('form')">New request</mp-button></mp-space
        ><mp-card :title="project.name" :subtitle="project.key" :description="project.description"
          ><template #title-action
            ><mp-tag>{{ project.archived ? 'Archived' : project.status }}</mp-tag></template
          ><mp-progress :percent="project.progress" /><mp-steps
            :model-value="project.status === 'Completed' ? 3 : project.status === 'In progress' ? 2 : 1"
            ><mp-step>Create project</mp-step><mp-step>Delivery</mp-step><mp-step>Delivered</mp-step></mp-steps
          ></mp-card
        ><mp-tabs default-value="info"
          ><mp-tab-pane name="info" title="Project information"
            ><mp-card title="Project details"
              ><mp-space direction="column" block
                ><mp-cell v-for="item in info" :key="item.label" :title="item.label">{{
                  item.value
                }}</mp-cell></mp-space
              ></mp-card
            ></mp-tab-pane
          ><mp-tab-pane name="tasks" title="Tasks"
            ><mp-card title="Delivery tasks"
              ><mp-space direction="column" block
                ><mp-checkbox
                  v-for="task in project.tasks"
                  :key="task.key"
                  :model-value="task.done"
                  :disabled="project.archived"
                  @update:model-value="(checked) => toggleTask(project, task.key, checked)"
                  >{{ task.title }}</mp-checkbox
                ></mp-space
              ></mp-card
            ></mp-tab-pane
          ><mp-tab-pane name="history" title="Activity log"
            ><mp-card title="Project activity"
              ><mp-space direction="column" block
                ><mp-cell v-for="event in projectEvents" :key="event.key"
                  >{{ timeLabel(event.at) }} · {{ event.text }}</mp-cell
                ><mp-empty
                  v-if="!projectEvents.length"
                  description="No updates for this project yet" /></mp-space></mp-card></mp-tab-pane></mp-tabs
        ><mp-card title="New update"
          ><mp-form layout="vertical"
            ><mp-form-item label="Update"
              ><mp-textarea
                v-model="noteText"
                placeholder="Describe progress, risks or next steps"
                :disabled="project.archived"
                edit-mode="direct" /></mp-form-item></mp-form
          ><mp-button status="primary" :disabled="!noteText.trim() || project.archived" @click="addNote"
            >Add update</mp-button
          ></mp-card
        ><mp-cell role="status" aria-live="polite">{{ notice }}</mp-cell
        ><mp-dialog
          v-model:open="createOpen"
          :title="editingKey ? 'Edit project details' : 'Create a project'"
          :footer="false"
          :unmount-on-close="true"
          ><mp-form :model="draft" layout="vertical" @submit="create"
            ><mp-grid :cols="{ xs: 1, md: 2 }" :col-gap="16" :row-gap="8"
              ><mp-grid-item
                ><mp-form-item label="Project name" field="name" :rules="required" feedback
                  ><mp-input
                    v-model="draft.name"
                    edit-mode="direct"
                    placeholder="Project name" /></mp-form-item></mp-grid-item
              ><mp-grid-item
                ><mp-form-item label="Owner" field="owner" :rules="required" feedback
                  ><mp-input
                    v-model="draft.owner"
                    edit-mode="direct"
                    placeholder="Owner" /></mp-form-item></mp-grid-item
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
                    edit-mode="popup" /></mp-form-item></mp-grid-item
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
              ><mp-button html-type="submit" status="primary">{{
                editingKey ? 'Save project' : 'Create project'
              }}</mp-button
              ><mp-button @click="createOpen = false">Cancel</mp-button></mp-space
            ><mp-cell role="status" aria-live="polite">{{ notice }}</mp-cell></mp-form
          ></mp-dialog
        ><mp-dialog v-model:open="archiveOpen" title="Archive selected projects?" :footer="false"
          ><mp-space direction="column" block
            ><mp-cell
              >Archive the selected projects? Their tasks and history are kept. Restore them using the ‘Archived’
              filter.</mp-cell
            ><mp-space wrap
              ><mp-button status="warning" @click="confirmArchive">Confirm archive</mp-button
              ><mp-button @click="archiveOpen = false">Keep project</mp-button></mp-space
            ></mp-space
          ></mp-dialog
        ></template
      ></mp-space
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
