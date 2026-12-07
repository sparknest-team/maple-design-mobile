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
  Pagination as MpPagination,
  Progress as MpProgress,
  Select as MpSelect,
  Space as MpSpace,
  Statistic as MpStatistic,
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

function resetWorkspace() {
  rows.value = initialProjects()
  favorites.value = []
  savedDraft.value = null
  latest.value = null
  activity.value = []

  record('', 'Sample workspace restored')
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

const statusOptions = ['All', 'Not started', 'In progress', 'Completed'].map((value) => ({
  value,
  label: value,
}))

const categories = ['Engineering', 'Design', 'Operations'].map((value) => ({
  value,
  label: value,
}))

const categoryOptions = [{ value: 'All', label: 'All categories' }, ...categories]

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

const pageRows = computed(() => filtered.value.slice((current.value - 1) * 4, current.value * 4))

watch(
  () => filtered.value.length,
  (length) => {
    current.value = Math.min(current.value, Math.max(1, Math.ceil(length / 4)))
  },
  { flush: 'sync' },
)

const done = computed(() => projects.value.filter((row) => row.status === 'Completed').length)

const budget = computed(() => projects.value.reduce((sum, row) => sum + row.budget, 0))

const overdue = computed(
  () => projects.value.filter((row) => row.status !== 'Completed' && row.dueDate && row.dueDate < day(0)).length,
)

const activeKey = ref(null)

const detailOpen = ref(false)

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

function finishSelected() {
  const batch = filtered.value.filter((row) => selected.value.includes(row.key))
  batch.forEach(deliverProject)
  notice.value = `Completed ${batch.length} selected projects.`
  selected.value = []
}

function startCreate() {
  editingKey.value = null
  draft.value = fresh()
  createOpen.value = true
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

function reset() {
  resetWorkspace()
  clear()
  activeKey.value = null
  detailOpen.value = false
  createOpen.value = false
  selected.value = []
  notice.value = 'Sample workspace reset.'
}

function csv() {
  const escape = (value) =>
    `"${String(typeof value === 'string' && /^[=+@-]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`
  return (
    '\ufeff' +
    [
      ['Project ID', 'Project name', 'Owner', 'Category', 'Status', 'Budget', 'Due date'],
      ...filtered.value.map((row) => [row.key, row.name, row.owner, row.category, row.status, row.budget, row.dueDate]),
    ]
      .map((line) => line.map(escape).join(','))
      .join('\r\n')
  )
}

function exportCsv() {
  const url = URL.createObjectURL(new Blob([csv()], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'Project search results.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  notice.value = `Exported ${filtered.value.length} matching records.`
}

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
</script>
<template>
  <mp-locale-provider locale="en-US">
    <mp-space class="practice-page" direction="column" block size="lg"
      ><mp-page-header
        title="Project management"
        subtitle="Search, edit, deliver and archive projects in one list"
        :show-back="false"
        ><template #extra
          ><mp-space wrap
            ><mp-button @click="exportCsv">Export filtered results</mp-button
            ><mp-button @click="reset">Reset workspace</mp-button
            ><mp-button status="primary" @click="startCreate">Quick create</mp-button></mp-space
          ></template
        ></mp-page-header
      ><mp-space wrap size="sm"
        ><mp-button @click="go('dashboard')">Dashboard</mp-button><mp-button @click="go('list')">Project list</mp-button
        ><mp-button @click="go('card')">Card view</mp-button
        ><mp-button status="primary" @click="go('form')">New request</mp-button></mp-space
      ><mp-cell
        >Local sample workspace · Changes are shared across these pages for this tab. You can restore archived projects.
        Reset restores the sample data.</mp-cell
      ><mp-grid :cols="{ xs: 2, md: 4 }" :col-gap="16" :row-gap="16"
        ><mp-grid-item
          ><mp-card><mp-statistic title="Active projects" :value="projects.length" /></mp-card></mp-grid-item
        ><mp-grid-item
          ><mp-card><mp-statistic title="Delivered" :value="done" /></mp-card></mp-grid-item
        ><mp-grid-item
          ><mp-card><mp-statistic title="Overdue" :value="overdue" /></mp-card></mp-grid-item
        ><mp-grid-item
          ><mp-card
            ><mp-statistic
              title="Total budget (CNY)"
              :value="budget"
              show-group-separator /></mp-card></mp-grid-item></mp-grid
      ><mp-card title="Filter projects"
        ><mp-form :model="query" layout="vertical" @submit="search"
          ><mp-grid :cols="{ xs: 1, md: 3 }" :col-gap="16" :row-gap="8"
            ><mp-grid-item
              ><mp-form-item label="Keyword"
                ><mp-input
                  v-model="query.keyword"
                  placeholder="Project name, ID, owner or category"
                  edit-mode="direct"
                  clearable /></mp-form-item></mp-grid-item
            ><mp-grid-item
              ><mp-form-item label="Project status"
                ><mp-select
                  v-model="query.status"
                  :options="statusOptions"
                  edit-mode="popup" /></mp-form-item></mp-grid-item
            ><mp-grid-item
              ><mp-form-item label="Category"
                ><mp-select
                  v-model="query.category"
                  :options="categoryOptions"
                  edit-mode="popup" /></mp-form-item></mp-grid-item></mp-grid
          ><mp-space wrap
            ><mp-checkbox v-model="query.archived" edit-mode="direct">Show archived projects</mp-checkbox
            ><mp-checkbox v-model="query.favorites" edit-mode="direct">Favorites only</mp-checkbox
            ><mp-button html-type="submit" status="primary">Search projects</mp-button
            ><mp-button @click="clear">Clear filters</mp-button></mp-space
          ></mp-form
        ></mp-card
      ><mp-card title="Project register"
        ><template #title-action
          ><mp-space wrap
            ><mp-button :disabled="!selected.length || applied.archived" @click="finishSelected"
              >Deliver selected ({{ selected.length }})</mp-button
            ><mp-button :disabled="!selected.length || applied.archived" @click="requestArchive([...selected])"
              >Archive selected</mp-button
            ></mp-space
          ></template
        ><mp-space direction="column" block
          ><mp-card
            v-for="row in pageRows"
            :key="row.key"
            :title="row.name"
            :subtitle="row.key"
            :description="row.owner + ' · ' + row.category"
            ><template #title-action
              ><mp-checkbox
                :model-value="selected.includes(row.key)"
                :aria-label="`Select ${row.name}`"
                @update:model-value="
                  (checked) => (selected = checked ? [...selected, row.key] : selected.filter((key) => key !== row.key))
                " /></template
            ><mp-space direction="column" block
              ><mp-space wrap
                ><mp-tag>{{ row.status }}</mp-tag
                ><mp-tag>{{ row.priority }}Priority</mp-tag></mp-space
              ><mp-progress :percent="row.progress" /><mp-cell title="Due date">{{ row.dueDate || 'Not set' }}</mp-cell
              ><mp-cell title="Budget">{{ money(row.budget) }} CNY</mp-cell></mp-space
            ><template #footer
              ><mp-space wrap
                ><mp-button size="sm" @click="go('detail', { project: row.key })">Details</mp-button
                ><mp-button v-if="!row.archived" size="sm" @click="startEdit(row)">Edit</mp-button
                ><mp-button v-if="!row.archived" size="sm" :disabled="row.status === 'Completed'" @click="finish(row)"
                  >Deliver</mp-button
                ><mp-button v-if="row.archived" size="sm" @click="restore(row)">Restore</mp-button
                ><mp-button v-else size="sm" @click="requestArchive([row.key])">Archive</mp-button></mp-space
              ></template
            ></mp-card
          ></mp-space
        ><mp-empty
          v-if="!filtered.length"
          description="No matching projects. Clear the filters to see all projects." /><template #footer
          ><mp-pagination v-model="current" :total="filtered.length" :page-size="4" /></template></mp-card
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
