<script setup>
import { computed, reactive, toRef, watch, onMounted } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  Cell as MpCell,
  Grid as MpGrid,
  GridItem as MpGridItem,
  LocaleProvider as MpLocaleProvider,
  PageHeader as MpPageHeader,
  Space as MpSpace,
  Statistic as MpStatistic,
  Tag as MpTag,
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

const savedDraft = toRef(sample, 'savedDraft')

const projects = computed(() => rows.value.filter((row) => !row.archived))

const done = computed(() => projects.value.filter((row) => row.status === 'Completed').length)

const overdue = computed(
  () => projects.value.filter((row) => row.status !== 'Completed' && row.dueDate && row.dueDate < day(0)).length,
)

function href(page, query = {}) {
  const prefix = typeof window === 'undefined' ? '' : (window.location.pathname.match(/^(.*?)\/en-US\//)?.[1] ?? '')
  const path = prefix + '/en-US/practice' + page[0].toUpperCase() + page.slice(1) + '/'
  const search = new URLSearchParams(query).toString()
  return path + (search ? '?' + search : '')
}

function go(page, query) {
  window.location.assign(href(page, query))
}

const pages = [
  {
    slug: 'dashboard',
    title: 'Team dashboard',
    summary: 'Filter project metrics, complete pending work and open project details.',
  },
  { slug: 'list', title: 'Project list', summary: 'Search, paginate, select records and complete projects in bulk.' },
  {
    slug: 'card',
    title: 'Project cards',
    summary: 'Filter mobile cards, save favorites and open individual projects.',
  },
  {
    slug: 'detail',
    title: 'Project details',
    summary: 'Manage tasks, delivery progress, follow-up notes and archiving.',
  },
  {
    slug: 'form',
    title: 'Multi-step project form',
    summary: 'Validate required fields, recover a draft and retry a submission.',
  },
  {
    slug: 'result',
    title: 'Results and recovery',
    summary: 'Explore success, service errors, denied access, missing pages and empty results.',
  },
]
</script>
<template>
  <mp-locale-provider locale="en-US">
    <mp-space direction="column" block size="lg"
      ><mp-page-header
        title="Mobile business scenarios"
        subtitle="A project workspace built with Maple mobile components"
        :show-back="false"
      /><mp-grid :cols="{ xs: 2, md: 4 }" :col-gap="16" :row-gap="16"
        ><mp-grid-item
          ><mp-card><mp-statistic title="Active projects" :value="projects.length" /></mp-card></mp-grid-item
        ><mp-grid-item
          ><mp-card><mp-statistic title="Delivered" :value="done" /></mp-card></mp-grid-item
        ><mp-grid-item
          ><mp-card><mp-statistic title="Overdue" :value="overdue" /></mp-card></mp-grid-item
        ><mp-grid-item
          ><mp-card
            ><mp-space direction="column"
              ><mp-tag>{{ savedDraft ? 'Draft available' : 'No pending drafts' }}</mp-tag
              ><mp-button @click="go('form')">{{
                savedDraft ? 'Continue draft' : 'Create a request'
              }}</mp-button></mp-space
            ></mp-card
          ></mp-grid-item
        ></mp-grid
      ><mp-card
        ><mp-cell
          >Follow one project through search, validation, submission and recovery. The pages share records in this tab.
          Refresh to retain the session or restore an archived project.</mp-cell
        ></mp-card
      ><mp-grid style="width: 100%" :cols="{ xs: 1, md: 2 }" :col-gap="16" :row-gap="16"
        ><mp-grid-item v-for="(page, index) in pages" :key="page.slug"
          ><mp-card :title="page.title" :subtitle="'0' + (index + 1)" :description="page.summary"
            ><template #footer
              ><mp-button status="primary" @click="go(page.slug)">Open {{ page.title }}</mp-button></template
            ></mp-card
          ></mp-grid-item
        ></mp-grid
      ></mp-space
    >
  </mp-locale-provider>
</template>
