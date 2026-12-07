<script setup>
import { ref, computed, reactive, toRef, watch, onMounted } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  Cell as MpCell,
  Empty as MpEmpty,
  Form as MpForm,
  FormItem as MpFormItem,
  Grid as MpGrid,
  GridItem as MpGridItem,
  LocaleProvider as MpLocaleProvider,
  PageHeader as MpPageHeader,
  Progress as MpProgress,
  Select as MpSelect,
  Space as MpSpace,
  Statistic as MpStatistic,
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

function deliverProject(row) {
  row.tasks.forEach((task) => {
    task.done = true
  })
  row.status = 'Completed'
  row.progress = 100
  record(row.key, `Project delivered: ${row.name}`)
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

const categories = ['Engineering', 'Design', 'Operations'].map((value) => ({
  value,
  label: value,
}))

const categoryOptions = [{ value: 'All', label: 'All categories' }, ...categories]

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

const activeKey = ref(null)

const detailOpen = ref(false)

const createOpen = ref(false)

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

function reset() {
  resetWorkspace()
  clear()
  activeKey.value = null
  detailOpen.value = false
  createOpen.value = false
  selected.value = []
  notice.value = 'Sample workspace reset.'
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

const category = ref('All')

const visible = computed(() =>
  projects.value.filter((row) => category.value === 'All' || row.category === category.value),
)

const completed = computed(() => visible.value.filter((row) => row.status === 'Completed').length)

const completion = computed(() =>
  visible.value.length ? Math.round((completed.value / visible.value.length) * 100) : 0,
)

const totalBudget = computed(() => visible.value.reduce((sum, row) => sum + row.budget, 0))

const visibleEvents = computed(() =>
  activity.value
    .filter((event) => !event.project || visible.value.some((row) => row.key === event.project))
    .slice(0, 6),
)

const pending = computed(() => visible.value.filter((row) => row.status !== 'Completed').slice(0, 4))

const timeLabel = (value) => new Date(value).toLocaleString('en-US')
</script>
<template>
  <mp-locale-provider locale="en-US">
    <mp-space class="practice-page" direction="column" block size="lg"
      ><mp-page-header
        title="Team dashboard"
        subtitle="Project metrics, outstanding tasks, deliveries and team activity"
        :show-back="false"
        ><template #extra
          ><mp-space wrap><mp-button @click="reset">Reset workspace</mp-button></mp-space></template
        ></mp-page-header
      ><mp-space wrap size="sm"
        ><mp-button @click="go('dashboard')">Dashboard</mp-button><mp-button @click="go('list')">Project list</mp-button
        ><mp-button @click="go('card')">Card view</mp-button
        ><mp-button status="primary" @click="go('form')">New request</mp-button></mp-space
      ><mp-cell
        >Local sample workspace · Changes are shared across these pages for this tab. You can restore archived projects.
        Reset restores the sample data.</mp-cell
      ><mp-card title="Overview"
        ><mp-form layout="vertical"
          ><mp-form-item label="Scope"
            ><mp-select v-model="category" :options="categoryOptions" edit-mode="popup" /></mp-form-item></mp-form
        ><mp-grid :cols="{ xs: 2, md: 4 }" :col-gap="16" :row-gap="16"
          ><mp-grid-item><mp-statistic title="Projects in scope" :value="visible.length" /></mp-grid-item
          ><mp-grid-item><mp-statistic title="Delivered projects" :value="completed" /></mp-grid-item
          ><mp-grid-item><mp-statistic title="Budget (CNY)" :value="totalBudget" show-group-separator /></mp-grid-item
          ><mp-grid-item
            ><mp-statistic title="Completion rate" :value="completion" suffix="%" /></mp-grid-item></mp-grid></mp-card
      ><mp-grid :cols="{ xs: 1, lg: 2 }" :col-gap="16" :row-gap="16"
        ><mp-grid-item
          ><mp-card title="My tasks"
            ><mp-space direction="column" block
              ><mp-card
                v-for="row in pending"
                :key="row.key"
                :title="row.name"
                :description="row.owner + ' · Due ' + row.dueDate"
                ><mp-progress :percent="row.progress" /><template #footer
                  ><mp-space wrap
                    ><mp-button @click="go('detail', { project: row.key })">Open project</mp-button
                    ><mp-button @click="finish(row)">Mark delivered</mp-button></mp-space
                  ></template
                ></mp-card
              ><mp-empty
                v-if="!pending.length"
                description="All projects in this scope have been delivered." /></mp-space></mp-card></mp-grid-item
        ><mp-grid-item
          ><mp-space direction="column" block
            ><mp-card title="Deliveries by category"
              ><mp-space direction="column" block
                ><mp-space v-for="item in categories" :key="item.value" direction="column" block
                  ><mp-cell
                    >{{ item.label }} ·
                    {{ projects.filter((row) => row.category === item.value && row.status === 'Completed').length }} /
                    {{ projects.filter((row) => row.category === item.value).length }} Completed</mp-cell
                  ><mp-progress
                    :percent="
                      projects.filter((row) => row.category === item.value).length
                        ? Math.round(
                            (projects.filter((row) => row.category === item.value && row.status === 'Completed')
                              .length /
                              projects.filter((row) => row.category === item.value).length) *
                              100,
                          )
                        : 0
                    " /></mp-space></mp-space></mp-card
            ><mp-card title="Recent activity"
              ><mp-space direction="column" block
                ><mp-cell v-for="event in visibleEvents" :key="event.key"
                  >{{ timeLabel(event.at) }} · {{ event.text }}</mp-cell
                ><mp-empty
                  v-if="!visibleEvents.length"
                  description="No activity yet" /></mp-space></mp-card></mp-space></mp-grid-item></mp-grid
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
