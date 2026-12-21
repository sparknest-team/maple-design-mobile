<script setup>
import { computed, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const tab = ref('all')
const popupOpen = ref(false)
const active = ref(null)
const assignee = ref('吴甲明')
const note = ref('')
const photos = ref([{ uid: 'p-1', name: 'terminal-check.jpg', status: 'success', percent: 100 }])

const engineers = [
  { label: '孟帅', value: '孟帅' },
  { label: '吴甲明', value: '吴甲明' },
  { label: '陈琳', value: '陈琳' },
]

const tickets = ref([
  {
    id: 'ALM-901',
    level: 'P0',
    title: '虹桥站 2 号枪线过温 (92°C)',
    status: '待接单',
    owner: '待认领',
    logs: ['14:32 网关触发 P0 过温保护告警'],
  },
  {
    id: 'ALM-902',
    level: 'P1',
    title: '苏州工业园站 BMS 通讯断连',
    status: '处理中',
    owner: '吴甲明',
    logs: ['14:15 吴甲明 已接单赶往现场', '14:10 心跳连续超时'],
  },
])

const list = computed(() =>
  tickets.value.filter((t) => tab.value === 'all' || (tab.value === 'done' ? t.status === '已恢复' : t.status !== '已恢复')),
)

function acceptTicket(item) {
  item.status = '处理中'
  item.owner = '我（当前值班）'
  item.logs.unshift('刚刚 移动端左滑快捷接单')
  Message.success(`已接单 ${item.id}`)
}
function openHandle(item) {
  active.value = item
  assignee.value = item.owner === '待认领' ? '吴甲明' : item.owner
  note.value = ''
  popupOpen.value = true
}
function transferTicket() {
  if (!active.value) {return}
  active.value.owner = assignee.value
  active.value.status = '处理中'
  active.value.logs.unshift(`刚刚 转派工单至 ${assignee.value}`)
  Message.info(`已转派给 ${assignee.value}`)
}
function closeTicket() {
  if (!active.value) {return}
  active.value.status = '已恢复'
  active.value.logs.unshift(`刚刚 现场拍照回传并关单：${note.value.trim() || '冷却泵排气恢复正常'}`)
  popupOpen.value = false
  Message.success('工单已闭环')
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-notice-bar status="danger" text="P0 紧急告警：虹桥站 2 号枪线过温，请左滑卡片立即接单处置。" />

    <mp-tabs v-model="tab" tab-list-aria-label="工单状态">
      <mp-tab-pane name="all" title="全部工单" />
      <mp-tab-pane name="open" title="待办处理" />
      <mp-tab-pane name="done" title="已恢复" />
    </mp-tabs>

    <mp-space direction="column" block size="sm">
      <mp-swipe-cell v-for="item in list" :key="item.id" :name="item.id">
        <mp-card :title="item.title" :subtitle="`${item.id} · 责任人：${item.owner}`">
          <template #title-action>
            <mp-tag :color="item.status === '已恢复' ? 'green' : item.level === 'P0' ? 'red' : 'orange'" size="sm">
              {{ item.level }} · {{ item.status }}
            </mp-tag>
          </template>
          <template #footer>
            <mp-button
              size="sm"
              status="primary"
              :variant="item.status === '已恢复' ? 'outline' : 'default'"
              block
              @click="openHandle(item)"
            >
              {{ item.status === '已恢复' ? '查看排障轨迹' : '现场上报 / 转派' }}
            </mp-button>
          </template>
        </mp-card>
        <template v-if="item.status === '待接单'" #right>
          <mp-button status="primary" variant="default" style="height: 100%; border-radius: 0" @click="acceptTicket(item)">
            接单
          </mp-button>
        </template>
      </mp-swipe-cell>
    </mp-space>

    <mp-popup v-model:open="popupOpen" placement="bottom">
      <mp-card v-if="active" :title="`现场处置 · ${active.id}`">
        <mp-space direction="column" block size="sm">
          <mp-form v-if="active.status !== '已恢复'" layout="horizontal" label-col-flex="4.8rem" item-divider>
            <mp-form-item label="协同转派">
              <mp-space align="center" block>
                <mp-people-select v-model="assignee" :options="engineers" />
                <mp-button size="xs" variant="outline" @click="transferTicket">转派</mp-button>
              </mp-space>
            </mp-form-item>
            <mp-form-item label="现场照片">
              <mp-upload v-model="photos" :max-files="3" />
            </mp-form-item>
            <mp-form-item label="排障说明">
              <mp-textarea v-model="note" variant="standard" placeholder="输入现场处置措施" />
            </mp-form-item>
          </mp-form>

          <mp-section title="流转记录">
            <mp-timeline>
              <mp-timeline-item v-for="(log, i) in active.logs" :key="i">{{ log }}</mp-timeline-item>
            </mp-timeline>
          </mp-section>
        </mp-space>
        <template #footer>
          <mp-space direction="column" block size="xs">
            <mp-button v-if="active.status !== '已恢复'" status="primary" variant="default" block @click="closeTicket">
              确认恢复关单
            </mp-button>
            <mp-button variant="outline" block @click="popupOpen = false">关闭</mp-button>
          </mp-space>
        </template>
      </mp-card>
    </mp-popup>
  </mp-space>
</template>
