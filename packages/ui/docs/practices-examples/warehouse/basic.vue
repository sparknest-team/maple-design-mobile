<script setup>
import { computed, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const snInput = ref('')
const sheetOpen = ref(false)
const activeItem = ref(null)

const manifest = ref([
  { sn: 'SN-100K-8801', name: '100kWh 长续航电池包 #01', status: '已核销' },
  { sn: 'SN-100K-8802', name: '100kWh 长续航电池包 #02', status: '待扫码' },
  { sn: 'SN-CBL-3309', name: '液冷超充枪线组件 #09', status: '待扫码' },
])

const scannedCount = computed(() => manifest.value.filter((m) => m.status === '已核销').length)

function verifySn(code) {
  const target = manifest.value.find((m) => m.sn.includes(code.trim().toUpperCase()))
  if (!target) {return Message.warning('当前调拨单未找到该序列号')}
  if (target.status === '已核销') {return Message.info(`${target.sn} 已核销，请勿重复扫描`)}
  target.status = '已核销'
  snInput.value = ''
  Message.success(`核销成功：${target.sn}`)
}
function simulateScan() {
  const next = manifest.value.find((m) => m.status === '待扫码')
  if (!next) {return Message.success('本单全部备件均已扫码核销完毕')}
  verifySn(next.sn)
}
function openIssue(item) {
  activeItem.value = item
  sheetOpen.value = true
}
function markIssue(action) {
  if (!activeItem.value) {return}
  activeItem.value.status = action.name
  Message.warning(`${activeItem.value.sn} 已登记：${action.name}`)
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="移动仓配扫码核销作业" :show-back="false">
        调拨单 TR-501 · 支持 PDA 扫码枪、摄像头扫码与序列号手输补录
        <template #footer>
          <mp-button size="sm" status="primary" variant="default" block @click="simulateScan">
            模拟现场扫码录入下一件备件
          </mp-button>
        </template>
      </mp-page-header>
    </mp-card>

    <mp-grid :cols="2" :col-gap="12">
      <mp-grid-item>
        <mp-card><mp-statistic title="应核销件数" :value="manifest.length" /></mp-card>
      </mp-grid-item>
      <mp-grid-item>
        <mp-card><mp-statistic title="已扫码核销" :value="scannedCount" /></mp-card>
      </mp-grid-item>
    </mp-grid>

    <mp-search
      v-model="snInput"
      placeholder="输入序列号后四位回车核销 (如 8802)"
      @search="({ modelValue }) => verifySn(modelValue)"
    />

    <mp-section title="本单待核销明细">
      <mp-card>
        <mp-cell v-for="item in manifest" :key="item.sn" border>
          <mp-space justify="space-between" align="center" block>
            <mp-space direction="column" size="xs">
              <mp-ellipsis>{{ item.name }}</mp-ellipsis>
              <mp-tag
                :color="item.status === '已核销' ? 'green' : item.status === '待扫码' ? 'blue' : 'red'"
                size="sm"
              >
                {{ item.sn }} · {{ item.status }}
              </mp-tag>
            </mp-space>
            <mp-button size="xs" variant="outline" @click="openIssue(item)">异常</mp-button>
          </mp-space>
        </mp-cell>
      </mp-card>
    </mp-section>

    <mp-action-sheet
      v-model:open="sheetOpen"
      :title="`异常登记 · ${activeItem?.sn || ''}`"
      :actions="[{ name: '条码污损人工复核' }, { name: '外箱磕碰暂缓出库' }, { name: '实物缺件待补发' }]"
      safe-area
      @select="markIssue"
    />
  </mp-space>
</template>
