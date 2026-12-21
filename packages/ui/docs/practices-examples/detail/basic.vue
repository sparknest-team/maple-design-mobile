<script setup>
import { computed, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const step = ref(2)
const checks = ref([
  { id: 'c1', label: 'BMS 电池管理系统通讯报文自检正常', done: true },
  { id: 'c2', label: '高压防震箱体锁扣与运输铅封完好无损', done: true },
  { id: 'c3', label: '随车调拨交接单与实物件数核对一致', done: false },
])

const logs = ref([
  { time: '14:20', text: '吴甲明 完成上海嘉定中心仓出库绝缘复检' },
  { time: '11:05', text: '孟帅 创建电池跨仓调拨流转单 BAT-2026-0892' },
])

const allDone = computed(() => checks.value.every((c) => c.done))

function toggleItem(item, val) {
  item.done = val
  logs.value.unshift({ time: '刚刚', text: `${val ? '完成核验' : '撤回核验'}：${item.label}` })
}
function advance() {
  if (!allDone.value) {return Message.warning('请先勾选完成全部现场安全核验项')}
  if (step.value < 3) {
    step.value = 3
    logs.value.unshift({ time: '刚刚', text: '现场确认签收完毕，电池包已入站上架' })
    Message.success('已完成入站签收')
  }
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="电池跨仓调拨流转单详情" :show-back="false">
        <template #extra>
          <mp-tag :color="step === 3 ? 'green' : 'brand'" size="sm">
            {{ step === 3 ? '已入站签收' : '待现场核验' }}
          </mp-tag>
        </template>
        单据编号 BAT-2026-0892 · 100kWh 长续航电池资产调拨
      </mp-page-header>
    </mp-card>

    <mp-section title="流转阶段进度">
      <mp-card>
        <mp-steps
          orientation="vertical"
          :model-value="step"
          :status="step === 3 ? 'finish' : 'process'"
        >
          <mp-step description="上海嘉定中心仓已完成出库扫码与装车">调拨单立项与出库复检</mp-step>
          <mp-step description="接收站工程师核对 BMS 状态、铅封与随车单据">到达场站现场安全核验</mp-step>
          <mp-step description="确认签收并同步更新换电站可用电池台账">场站入库签收与上架</mp-step>
        </mp-steps>
      </mp-card>
    </mp-section>

    <mp-section title="资产基础档案">
      <mp-card>
        <mp-cell title="电池包规格" border>100kWh 长续航动力电池包</mp-cell>
        <mp-cell title="调出仓库" border>上海嘉定中心备件仓</mp-cell>
        <mp-cell title="接收场站" border>苏州工业园综合换电站</mp-cell>
        <mp-cell title="现场交接负责人">孟帅（华东运维组）</mp-cell>
      </mp-card>
    </mp-section>

    <mp-card>
      <mp-tabs default-value="checks" tab-list-aria-label="详情记录">
        <mp-tab-pane name="checks" title="现场安全核验清单">
          <mp-cell v-for="item in checks" :key="item.id" border>
            <mp-checkbox :model-value="item.done" @change="(v) => toggleItem(item, v)">
              {{ item.label }}
            </mp-checkbox>
          </mp-cell>
        </mp-tab-pane>
        <mp-tab-pane name="logs" title="审计与流转轨迹">
          <mp-timeline>
            <mp-timeline-item v-for="(log, idx) in logs" :key="idx" :label="log.time">{{ log.text }}</mp-timeline-item>
          </mp-timeline>
        </mp-tab-pane>
      </mp-tabs>
    </mp-card>

    <mp-safe-area :edges="['bottom']">
      <mp-button status="primary" variant="default" block :disabled="step >= 3" @click="advance">
        {{ step >= 3 ? '已完成场站入库签收' : '确认核验通过并入站签收' }}
      </mp-button>
    </mp-safe-area>
  </mp-space>
</template>
