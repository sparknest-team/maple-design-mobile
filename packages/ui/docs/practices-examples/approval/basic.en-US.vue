<script setup>
import { computed, ref } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  Cell as MpCell,
  Empty as MpEmpty,
  LocaleProvider as MpLocaleProvider,
  Message,
  PageHeader as MpPageHeader,
  Popup as MpPopup,
  Space as MpSpace,
  Step as MpStep,
  Steps as MpSteps,
  TabPane as MpTabPane,
  Tabs as MpTabs,
  Tag as MpTag,
  Textarea as MpTextarea,
} from '@maple-design/ui-vue'
import '@maple-design/ui-vue/style'

const tab = ref('pending')
const popupOpen = ref(false)
const current = ref(null)
const remark = ref('')

const orders = ref([
  { id: 'APR-301', title: 'East Grid Peak Tariff Update', applicant: 'Emma · Operations', detail: '0.45 -> 0.38 USD/kWh', status: 'Pending', step: 2, comment: '' },
  { id: 'APR-302', title: 'Liquid-Cooled Cable Request', applicant: 'Noah · Field Service', detail: '4 assemblies for Suzhou', status: 'Pending', step: 2, comment: '' },
  { id: 'APR-300', title: 'OCC Viewer Role Grant', applicant: 'Liam · Platform', detail: 'Role occ:viewer', status: 'Approved', step: 3, comment: 'Approved' },
])

const visible = computed(() => orders.value.filter((o) => (tab.value === 'pending' ? o.status === 'Pending' : o.status !== 'Pending')))

function openDetail(item) {
  current.value = item
  remark.value = ''
  popupOpen.value = true
}
function decide(pass) {
  if (!current.value) {return}
  if (!pass && !remark.value.trim()) {return Message.warning('Enter a reason before rejecting')}
  current.value.status = pass ? 'Approved' : 'Rejected'
  current.value.step = pass ? 3 : 2
  current.value.comment = remark.value.trim() || 'Approved'
  popupOpen.value = false
  Message.success(`${current.value.id} ${current.value.status}`)
}
</script>

<template>
  <mp-locale-provider locale="en-US">
    <mp-space direction="column" block size="md">
      <mp-card>
        <mp-page-header title="Mobile Approval Center" :show-back="false">
          Fast summary review, vertical workflow tracking and sign-off
        </mp-page-header>
      </mp-card>

      <mp-tabs v-model="tab" tab-list-aria-label="Approval queues">
        <mp-tab-pane name="pending" title="Pending" />
        <mp-tab-pane name="done" title="Processed" />
      </mp-tabs>

      <mp-empty v-if="!visible.length" description="No pending requests" />

      <mp-space v-else direction="column" block size="sm">
        <mp-card v-for="item in visible" :key="item.id" :title="item.title" :subtitle="`${item.applicant} · ${item.detail}`">
          <template #title-action>
            <mp-tag :color="item.status === 'Approved' ? 'green' : item.status === 'Rejected' ? 'red' : 'brand'" size="sm">{{ item.status }}</mp-tag>
          </template>
          <template #footer>
            <mp-button size="sm" :status="item.status === 'Pending' ? 'primary' : 'default'" block @click="openDetail(item)">
              {{ item.status === 'Pending' ? 'Review Request' : 'View Details' }}
            </mp-button>
          </template>
        </mp-card>
      </mp-space>

      <mp-popup v-model:open="popupOpen" placement="bottom">
        <mp-card v-if="current" :title="current.title">
          <mp-space direction="column" block size="sm">
            <mp-steps
              orientation="vertical"
              :model-value="current.step"
              :status="current.status === 'Approved' ? 'finish' : current.status === 'Rejected' ? 'error' : 'process'"
            >
              <mp-step description="Applicant submitted change details">Request Submitted</mp-step>
              <mp-step description="Manager verifying scope and policy">Manager Review</mp-step>
              <mp-step description="Configuration published automatically">Archived & Effective</mp-step>
            </mp-steps>
            <mp-cell title="Request ID" border>{{ current.id }}</mp-cell>
            <mp-cell title="Applicant" border>{{ current.applicant }}</mp-cell>
            <mp-cell title="Change" border>{{ current.detail }}</mp-cell>
            <mp-cell v-if="current.comment" title="Comment">{{ current.comment }}</mp-cell>
            <mp-textarea v-if="current.status === 'Pending'" v-model="remark" placeholder="Comment (required to reject)" />
          </mp-space>
          <template #footer>
            <mp-space v-if="current.status === 'Pending'" direction="column" block size="xs">
              <mp-button status="primary" variant="default" block @click="decide(true)">Approve</mp-button>
              <mp-button status="danger" variant="outline" block @click="decide(false)">Reject</mp-button>
            </mp-space>
            <mp-button v-else variant="outline" block @click="popupOpen = false">Close</mp-button>
          </template>
        </mp-card>
      </mp-popup>
    </mp-space>
  </mp-locale-provider>
</template>
