<script setup>
import { computed, ref } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  LocaleProvider as MpLocaleProvider,
  PageHeader as MpPageHeader,
  RadioGroup as MpRadioGroup,
  Space as MpSpace,
  Tag as MpTag,
} from '@maple-design/ui-vue'
import '@maple-design/ui-vue/style'

const category = ref('all')

const scenarios = [
  { slug: 'dashboard', group: 'base', tag: 'KPI', title: 'Operations dashboard', summary: 'Notice bar, pull-to-refresh 2x2 KPI grid and quick task completion.' },
  { slug: 'list', group: 'base', tag: 'List', title: 'Query list', summary: 'Mobile search, status tabs, swipe-to-archive and bottom creation sheet.' },
  { slug: 'card', group: 'base', tag: 'Cards', title: 'Resource cards', summary: 'Single-column device load cards with ActionSheet remote commands.' },
  { slug: 'detail', group: 'base', tag: 'Detail', title: 'Business detail', summary: 'Vertical Cell sections, checklist/timeline tabs and SafeArea CTA.' },
  { slug: 'form', group: 'base', tag: 'Form', title: 'Multi-step project form', summary: 'Short mobile steps, draft recovery and in-place retry on weak networks.' },
  { slug: 'result', group: 'base', tag: 'Result', title: 'Results and recovery', summary: 'Receipt feedback, offline retry, 403 access request and empty states.' },
  { slug: 'alarm', group: 'biz', tag: 'Ops', title: 'Alarms and tickets', summary: 'Urgent P0 banner, swipe-to-accept, field photo upload and reassignment.' },
  { slug: 'approval', group: 'biz', tag: 'Flow', title: 'Approvals and workflows', summary: 'Pending/processed tabs, popup summary review and mandatory reject note.' },
  { slug: 'warehouse', group: 'biz', tag: 'WMS', title: 'Warehouse and asset flow', summary: 'Barcode/SN scan verification, outbound counts and exception sheet.' },
  { slug: 'strategy', group: 'biz', tag: 'Policy', title: 'Category tree and policy config', summary: 'Cascader cluster selector, inline rule switches and slider tuning.' },
  { slug: 'schedule', group: 'biz', tag: 'Shift', title: 'Inspection scheduling', summary: 'Daily shift switcher, station checklist and handwritten Signature.' },
]

const visible = computed(() => (category.value === 'all' ? scenarios : scenarios.filter((s) => s.group === category.value)))

function open(slug) {
  const prefix = typeof window === 'undefined' ? '' : (window.location.pathname.match(/^(.*?)\/en-US\//)?.[1] ?? '')
  window.location.assign(`${prefix}/en-US/practices/${slug}/`)
}
</script>

<template>
  <mp-locale-provider locale="en-US">
    <mp-space direction="column" block size="md">
      <mp-card>
        <mp-page-header title="Mobile Business Scenarios" :show-back="false">
          11 touch-native field-operations, approval, warehouse and inspection workflows
        </mp-page-header>
      </mp-card>

      <mp-radio-group
        v-model="category"
        variant="enclosed"
        size="sm"
        :options="[
          { label: 'All (11)', value: 'all' },
          { label: 'Core Base (6)', value: 'base' },
          { label: 'Operations (5)', value: 'biz' },
        ]"
      />

      <mp-space direction="column" block size="sm">
        <mp-card v-for="item in visible" :key="item.slug" :title="item.title" :description="item.summary">
          <template #title-action>
            <mp-tag :color="item.group === 'biz' ? 'brand' : 'gray'" size="sm">{{ item.tag }}</mp-tag>
          </template>
          <template #footer>
            <mp-button status="primary" variant="default" size="sm" block @click="open(item.slug)">Open {{ item.title }}</mp-button>
          </template>
        </mp-card>
      </mp-space>
    </mp-space>
  </mp-locale-provider>
</template>
