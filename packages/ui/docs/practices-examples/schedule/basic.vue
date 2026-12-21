<script setup>
import { computed, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const dayTab = ref('today')
const popupOpen = ref(false)
const activeShift = ref(null)
const signed = ref(false)

const shifts = ref([
  {
    id: 'INS-01',
    day: 'today',
    slot: '09:30 - 11:30',
    station: '上海虹桥枢纽换电站',
    type: '电气安全例检',
    done: false,
    checks: [
      { label: '配电柜温升与接地电阻正常', checked: true },
      { label: '消防气溶胶装置压力在绿区', checked: false },
    ],
  },
  {
    id: 'INS-02',
    day: 'today',
    slot: '14:00 - 16:00',
    station: '嘉定中心超充站',
    type: '液冷枪线专项核验',
    done: true,
    checks: [{ label: '冷却液液位与循环泵无渗漏', checked: true }],
  },
  {
    id: 'INS-03',
    day: 'tomorrow',
    slot: '10:00 - 12:00',
    station: '苏州工业园换电站',
    type: '消防联动季检',
    done: false,
    checks: [{ label: '烟感报警器联动测试通过', checked: false }],
  },
])

const visibleShifts = computed(() => shifts.value.filter((s) => s.day === dayTab.value))

function openCheck(item) {
  activeShift.value = item
  signed.value = item.done
  popupOpen.value = true
}
function finishInspect() {
  if (!activeShift.value) {return}
  if (!activeShift.value.checks.every((c) => c.checked)) {
    return Message.warning('请先勾选完成所有现场检查项')
  }
  if (!signed.value) {
    return Message.warning('请在签名区手写签名确认')
  }
  activeShift.value.done = true
  popupOpen.value = false
  Message.success(`${activeShift.value.station} 巡检已签字归档`)
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="我的现场巡检排班执行单" :show-back="false">
        按班次查看今日巡检场站，到站逐项核验并手写电子签名归档
      </mp-page-header>
    </mp-card>

    <mp-radio-group
      v-model="dayTab"
      variant="enclosed"
      size="sm"
      :options="[
        { label: '今日班次 (12-21)', value: 'today' },
        { label: '明日预告 (12-22)', value: 'tomorrow' },
      ]"
    />

    <mp-space direction="column" block size="sm">
      <mp-card
        v-for="item in visibleShifts"
        :key="item.id"
        :title="item.station"
        :subtitle="`${item.slot} · ${item.type}`"
      >
        <template #title-action>
          <mp-tag :color="item.done ? 'green' : 'brand'" size="sm">
            {{ item.done ? '已签字交接' : '待巡检' }}
          </mp-tag>
        </template>
        <template #footer>
          <mp-button
            size="sm"
            :status="item.done ? 'default' : 'primary'"
            :variant="item.done ? 'outline' : 'default'"
            block
            @click="openCheck(item)"
          >
            {{ item.done ? '查看巡检记录' : '开始打卡与签字' }}
          </mp-button>
        </template>
      </mp-card>
    </mp-space>

    <mp-popup v-model:open="popupOpen" placement="bottom">
      <mp-card v-if="activeShift" :title="`现场核验 · ${activeShift.station}`">
        <mp-space direction="column" block size="sm">
          <mp-cell v-for="(chk, idx) in activeShift.checks" :key="idx" border>
            <mp-checkbox v-model="chk.checked" :disabled="activeShift.done">{{ chk.label }}</mp-checkbox>
          </mp-cell>

          <mp-section v-if="!activeShift.done" title="巡检人手写电子签名">
            <mp-paper>
              <mp-signature status="primary" @end="signed = true" />
            </mp-paper>
          </mp-section>
        </mp-space>
        <template #footer>
          <mp-space direction="column" block size="xs">
            <mp-button v-if="!activeShift.done" status="primary" variant="default" block @click="finishInspect">
              确认签字提交
            </mp-button>
            <mp-button variant="outline" block @click="popupOpen = false">关闭</mp-button>
          </mp-space>
        </template>
      </mp-card>
    </mp-popup>
  </mp-space>
</template>
