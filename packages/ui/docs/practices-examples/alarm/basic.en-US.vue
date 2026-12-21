<script setup>
import { computed, ref } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  Form as MpForm,
  FormItem as MpFormItem,
  LocaleProvider as MpLocaleProvider,
  Message,
  NoticeBar as MpNoticeBar,
  PeopleSelect as MpPeopleSelect,
  Popup as MpPopup,
  Section as MpSection,
  Space as MpSpace,
  SwipeCell as MpSwipeCell,
  TabPane as MpTabPane,
  Tabs as MpTabs,
  Tag as MpTag,
  Textarea as MpTextarea,
  Timeline as MpTimeline,
  TimelineItem as MpTimelineItem,
  Upload as MpUpload,
} from '@maple-design/ui-vue'
import '@maple-design/ui-vue/style'

const tab = ref('all')
const popupOpen = ref(false)
const active = ref(null)
const assignee = ref('Noah')
const note = ref('')
const photos = ref([{ uid: 'p-1', name: 'coolant-check.jpg', status: 'success', percent: 100 }])

const engineers = [
  { label: 'Liam', value: 'Liam' },
  { label: 'Noah', value: 'Noah' },
  { label: 'Emma', value: 'Emma' },
]

const tickets = ref([
  { id: 'ALM-901', level: 'P0', title: 'Hongqiao Hub #2 Cable Overheat', status: 'Open', owner: 'Unassigned', logs: ['14:32 Thermal protection triggered (92C)'] },
  { id: 'ALM-902', level: 'P1', title: 'Suzhou Hub BMS Heartbeat Lost', status: 'Assigned', owner: 'Noah', logs: ['14:15 Noah accepted ticket on mobile'] },
])

const list = computed(() =>
  tickets.value.filter((t) => tab.value === 'all' || (tab.value === 'done' ? t.status === 'Resolved' : t.status !== 'Resolved')),
)

function acceptTicket(item) {
  item.status = 'Assigned'
  item.owner = 'Liam (On duty)'
  item.logs.unshift('Just now Accepted via mobile swipe')
  Message.success(`Accepted ${item.id}`)
}
function openHandle(item) {
  active.value = item
  assignee.value = item.owner === 'Unassigned' ? 'Noah' : item.owner
  note.value = ''
  popupOpen.value = true
}
function reassign() {
  if (!active.value) {return}
  active.value.owner = assignee.value
  active.value.status = 'Assigned'
  active.value.logs.unshift(`Just now Reassigned to ${assignee.value}`)
  Message.info(`Reassigned to ${assignee.value}`)
}
function resolveTicket() {
  if (!active.value) {return}
  active.value.status = 'Resolved'
  active.value.logs.unshift(`Just now Closed with photo: ${note.value.trim() || 'Pump bled and verified'}`)
  popupOpen.value = false
  Message.success('Ticket closed')
}
</script>

<template>
  <mp-locale-provider locale="en-US">
    <mp-space direction="column" block size="md">
      <mp-notice-bar status="danger" text="P0 Critical: Hongqiao #2 cable overheat. Swipe left to accept." />

      <mp-tabs v-model="tab" tab-list-aria-label="Ticket status">
        <mp-tab-pane name="all" title="All" />
        <mp-tab-pane name="open" title="Active" />
        <mp-tab-pane name="done" title="Resolved" />
      </mp-tabs>

      <mp-space direction="column" block size="sm">
        <mp-swipe-cell v-for="item in list" :key="item.id" :name="item.id">
          <mp-card :title="item.title" :subtitle="`${item.id} · Owner: ${item.owner}`">
            <template #title-action>
              <mp-tag :color="item.status === 'Resolved' ? 'green' : item.level === 'P0' ? 'red' : 'orange'" size="sm">
                {{ item.level }} · {{ item.status }}
              </mp-tag>
            </template>
            <template #footer>
              <mp-button size="sm" status="primary" block @click="openHandle(item)">
                {{ item.status === 'Resolved' ? 'View Timeline' : 'Report Fix / Reassign' }}
              </mp-button>
            </template>
          </mp-card>
          <template v-if="item.status === 'Open'" #right>
            <mp-button status="primary" style="height: 100%; border-radius: 0" @click="acceptTicket(item)">Accept</mp-button>
          </template>
        </mp-swipe-cell>
      </mp-space>

      <mp-popup v-model:open="popupOpen" placement="bottom">
        <mp-card v-if="active" :title="`Field Action · ${active.id}`">
          <mp-space direction="column" block size="sm">
            <mp-form v-if="active.status !== 'Resolved'" layout="vertical">
              <mp-form-item label="Reassign">
                <mp-space block>
                  <mp-people-select v-model="assignee" :options="engineers" />
                  <mp-button size="sm" variant="outline" @click="reassign">Assign</mp-button>
                </mp-space>
              </mp-form-item>
              <mp-form-item label="Field Photo"><mp-upload v-model="photos" :max-files="3" /></mp-form-item>
              <mp-form-item label="Resolution Note"><mp-textarea v-model="note" placeholder="Describe fix" /></mp-form-item>
            </mp-form>
            <mp-section title="Timeline">
              <mp-timeline>
                <mp-timeline-item v-for="(log, i) in active.logs" :key="i">{{ log }}</mp-timeline-item>
              </mp-timeline>
            </mp-section>
          </mp-space>
          <template #footer>
            <mp-space block>
              <mp-button variant="outline" @click="popupOpen = false">Close</mp-button>
              <mp-button v-if="active.status !== 'Resolved'" status="primary" @click="resolveTicket">Resolve Ticket</mp-button>
            </mp-space>
          </template>
        </mp-card>
      </mp-popup>
    </mp-space>
  </mp-locale-provider>
</template>
