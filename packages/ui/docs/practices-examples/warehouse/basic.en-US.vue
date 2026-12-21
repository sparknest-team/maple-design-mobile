<script setup>
import { computed, ref } from 'vue'
import {
  ActionSheet as MpActionSheet,
  Button as MpButton,
  Card as MpCard,
  Cell as MpCell,
  Ellipsis as MpEllipsis,
  Grid as MpGrid,
  GridItem as MpGridItem,
  LocaleProvider as MpLocaleProvider,
  Message,
  PageHeader as MpPageHeader,
  Search as MpSearch,
  Section as MpSection,
  Space as MpSpace,
  Statistic as MpStatistic,
  Tag as MpTag,
} from '@maple-design/ui-vue'
import '@maple-design/ui-vue/style'

const snInput = ref('')
const sheetOpen = ref(false)
const activeItem = ref(null)

const manifest = ref([
  { sn: 'SN-100K-8801', name: '100kWh Long-Range Pack #01', status: 'Verified' },
  { sn: 'SN-100K-8802', name: '100kWh Long-Range Pack #02', status: 'Awaiting scan' },
  { sn: 'SN-CBL-3309', name: 'Liquid-Cooled Cable #09', status: 'Awaiting scan' },
])

const scannedCount = computed(() => manifest.value.filter((m) => m.status === 'Verified').length)

function verifySn(code) {
  const target = manifest.value.find((m) => m.sn.includes(code.trim().toUpperCase()))
  if (!target) {return Message.warning('Serial number not in current manifest')}
  if (target.status === 'Verified') {return Message.info(`${target.sn} already verified`)}
  target.status = 'Verified'
  snInput.value = ''
  Message.success(`Verified ${target.sn}`)
}
function simulateScan() {
  const next = manifest.value.find((m) => m.status === 'Awaiting scan')
  if (!next) {return Message.success('All items in manifest are verified')}
  verifySn(next.sn)
}
function openIssue(item) {
  activeItem.value = item
  sheetOpen.value = true
}
function markIssue(action) {
  if (!activeItem.value) {return}
  activeItem.value.status = action.name
  Message.warning(`${activeItem.value.sn}: ${action.name}`)
}
</script>

<template>
  <mp-locale-provider locale="en-US">
    <mp-space direction="column" block size="md">
      <mp-card>
        <mp-page-header title="Handheld Warehouse Verification" :show-back="false">
          Transfer TR-501 · Outbound barcode scanning and serial-number check
          <template #footer>
            <mp-button size="sm" status="primary" variant="default" block @click="simulateScan">
              Simulate Scanning Next Manifest Item
            </mp-button>
          </template>
        </mp-page-header>
      </mp-card>

      <mp-grid :cols="2" :col-gap="12">
        <mp-grid-item><mp-card><mp-statistic title="Manifest Total" :value="manifest.length" /></mp-card></mp-grid-item>
        <mp-grid-item><mp-card><mp-statistic title="Verified" :value="scannedCount" /></mp-card></mp-grid-item>
      </mp-grid>

      <mp-search
        v-model="snInput"
        placeholder="Enter last 4 digits of SN (e.g. 8802)"
        @search="({ modelValue }) => verifySn(modelValue)"
      />

      <mp-section title="Manifest Items">
        <mp-card>
          <mp-cell v-for="item in manifest" :key="item.sn" border>
            <mp-space justify="space-between" align="center" block>
              <mp-space direction="column" size="xs">
                <mp-ellipsis>{{ item.name }}</mp-ellipsis>
                <mp-tag :color="item.status === 'Verified' ? 'green' : item.status === 'Awaiting scan' ? 'blue' : 'red'" size="sm">
                  {{ item.sn }} · {{ item.status }}
                </mp-tag>
              </mp-space>
              <mp-button size="xs" variant="outline" @click="openIssue(item)">Flag</mp-button>
            </mp-space>
          </mp-cell>
        </mp-card>
      </mp-section>

      <mp-action-sheet
        v-model:open="sheetOpen"
        :title="`Flag Exception · ${activeItem?.sn || ''}`"
        :actions="[{ name: 'Label unreadable' }, { name: 'Crate damaged' }, { name: 'Missing accessory' }]"
        safe-area
        @select="markIssue"
      />
    </mp-space>
  </mp-locale-provider>
</template>
