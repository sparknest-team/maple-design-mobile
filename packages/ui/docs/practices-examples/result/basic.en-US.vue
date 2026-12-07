<script setup>
import { ref, computed, reactive, toRef, watch, onMounted } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  Cell as MpCell,
  Form as MpForm,
  FormItem as MpFormItem,
  LocaleProvider as MpLocaleProvider,
  PageHeader as MpPageHeader,
  Result as MpResult,
  Select as MpSelect,
  Space as MpSpace,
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

const latest = toRef(sample, 'latest')

const notice = ref("Pages share this tab's data, including after a refresh.")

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

const state = ref('success')

onMounted(() => {
  state.value = String(params.value.state || 'success')
})

const retries = ref(0)

const lastProject = computed(() => rows.value.find((row) => row.key === (params.value.project || latest.value)))

const resultOptions = [
  { value: 'success', label: 'Success' },
  { value: '500', label: 'Service error' },
  { value: '403', label: 'Access denied' },
  { value: '404', label: 'Project not found' },
  { value: 'empty', label: 'No projects' },
]

const content = computed(
  () =>
    ({
      success: [
        'Success',
        lastProject.value
          ? `${lastProject.value.key} · ${lastProject.value.name}`
          : 'Return to the project list or start a new request.',
      ],
      500: ['Could not save', 'This example simulates a temporary failure. Retry to continue.'],
      403: ['Access restricted', 'This example simulates restricted access. Return to the dashboard.'],
      404: ['Project not found', 'Choose a project from the list to open its current details.'],
      empty: ['No projects yet', 'Create a request to start a project with a delivery checklist.'],
    })[state.value] || ['Unknown result', 'Select a result below.'],
)

function recover() {
  if (state.value === '500') {
    retries.value++
    state.value = 'success'
    notice.value = `Retry ${retries.value} succeeded.`
  } else if (state.value === 'empty') {
    go('form')
  } else {
    go('list')
  }
}
</script>
<template>
  <mp-locale-provider locale="en-US">
    <mp-space class="practice-page" direction="column" block size="lg"
      ><mp-page-header
        title="Results and recovery"
        subtitle="Choose the next action for a project or recover from an error"
        :show-back="false"
        ><template #extra><mp-space wrap></mp-space></template></mp-page-header
      ><mp-space wrap size="sm"
        ><mp-button @click="go('dashboard')">Dashboard</mp-button><mp-button @click="go('list')">Project list</mp-button
        ><mp-button @click="go('card')">Card view</mp-button
        ><mp-button status="primary" @click="go('form')">New request</mp-button></mp-space
      ><mp-card title="View result"
        ><mp-form layout="vertical"
          ><mp-form-item label="Result to preview"
            ><mp-select v-model="state" :options="resultOptions" edit-mode="popup" /></mp-form-item></mp-form></mp-card
      ><mp-card
        ><mp-result
          :status="resultOptions.some((item) => item.value === state) ? state : 'warning'"
          :title="content[0]"
          :subtitle="content[1]"
          ><template #extra
            ><mp-space wrap
              ><mp-button status="primary" @click="recover">{{
                state === '500' ? 'Retry' : state === 'empty' ? 'New project request' : 'Back to project list'
              }}</mp-button
              ><mp-button v-if="state === 'success' && lastProject" @click="go('detail', { project: lastProject.key })"
                >View latest project</mp-button
              ><mp-button @click="go('dashboard')">Back to dashboard</mp-button></mp-space
            ></template
          ></mp-result
        ></mp-card
      ><mp-cell role="status" aria-live="polite">{{ notice }}</mp-cell></mp-space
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
