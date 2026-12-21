<script setup>
import { computed, ref } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  Cell as MpCell,
  Checkbox as MpCheckbox,
  LocaleProvider as MpLocaleProvider,
  Message,
  PageHeader as MpPageHeader,
  Paper as MpPaper,
  Popup as MpPopup,
  RadioGroup as MpRadioGroup,
  Section as MpSection,
  Signature as MpSignature,
  Space as MpSpace,
  Tag as MpTag,
} from '@maple-design/ui-vue'
import '@maple-design/ui-vue/style'

const dayTab = ref('today')
const popupOpen = ref(false)
const activeShift = ref(null)
const signed = ref(false)

const shifts = ref([
  {
    id: 'INS-01',
    day: 'today',
    slot: '09:30 - 11:30',
    station: 'Hongqiao Swap Hub',
    type: 'Electrical Safety Check',
    done: false,
    checks: [
      { label: 'Cabinet temperature and grounding verified', checked: true },
      { label: 'Aerosol fire-suppression pressure in green zone', checked: false },
    ],
  },
  {
    id: 'INS-02',
    day: 'today',
    slot: '14:00 - 16:00',
    station: 'Jiading Supercharger',
    type: 'Coolant Loop Check',
    done: true,
    checks: [{ label: 'Reservoir level and pump seal verified', checked: true }],
  },
  {
    id: 'INS-03',
    day: 'tomorrow',
    slot: '10:00 - 12:00',
    station: 'Suzhou Park Hub',
    type: 'Quarterly Fire Drill',
    done: false,
    checks: [{ label: 'Smoke sensor relay test passed', checked: false }],
  },
])

const visible = computed(() => shifts.value.filter((s) => s.day === dayTab.value))

function openCheck(item) {
  activeShift.value = item
  signed.value = item.done
  popupOpen.value = true
}
function finishInspect() {
  if (!activeShift.value) {return}
  if (!activeShift.value.checks.every((c) => c.checked)) {return Message.warning('Complete all checklist items first')}
  if (!signed.value) {return Message.warning('Sign inside the signature pad to confirm')}
  activeShift.value.done = true
  popupOpen.value = false
  Message.success(`${activeShift.value.station} signed and archived`)
}
</script>

<template>
  <mp-locale-provider locale="en-US">
    <mp-space direction="column" block size="md">
      <mp-card>
        <mp-page-header title="My Field Inspection Shifts" :show-back="false">
          On-site safety checklist verification and handwritten signature handover
        </mp-page-header>
      </mp-card>

      <mp-radio-group
        v-model="dayTab"
        variant="enclosed"
        size="sm"
        :options="[
          { label: 'Today (Dec 21)', value: 'today' },
          { label: 'Tomorrow (Dec 22)', value: 'tomorrow' },
        ]"
      />

      <mp-space direction="column" block size="sm">
        <mp-card v-for="item in visible" :key="item.id" :title="item.station" :subtitle="`${item.slot} · ${item.type}`">
          <template #title-action>
            <mp-tag :color="item.done ? 'green' : 'brand'" size="sm">{{ item.done ? 'Signed' : 'Scheduled' }}</mp-tag>
          </template>
          <template #footer>
            <mp-button size="sm" :status="item.done ? 'default' : 'primary'" block @click="openCheck(item)">
              {{ item.done ? 'View Record' : 'Start Checklist & Sign' }}
            </mp-button>
          </template>
        </mp-card>
      </mp-space>

      <mp-popup v-model:open="popupOpen" placement="bottom">
        <mp-card v-if="activeShift" :title="`Inspect · ${activeShift.station}`">
          <mp-space direction="column" block size="sm">
            <mp-cell v-for="(chk, idx) in activeShift.checks" :key="idx" border>
              <mp-checkbox v-model="chk.checked" :disabled="activeShift.done">{{ chk.label }}</mp-checkbox>
            </mp-cell>
            <mp-section v-if="!activeShift.done" title="Inspector Signature">
              <mp-paper>
                <mp-signature status="primary" @end="signed = true" />
              </mp-paper>
            </mp-section>
          </mp-space>
          <template #footer>
            <mp-space block>
              <mp-button variant="outline" @click="popupOpen = false">Close</mp-button>
              <mp-button v-if="!activeShift.done" status="primary" @click="finishInspect">Submit & Sign</mp-button>
            </mp-space>
          </template>
        </mp-card>
      </mp-popup>
    </mp-space>
  </mp-locale-provider>
</template>
