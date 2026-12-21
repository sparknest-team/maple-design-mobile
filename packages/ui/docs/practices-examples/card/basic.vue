<script setup>
import { computed, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const keyword = ref('')
const filter = ref('all')
const sheetOpen = ref(false)
const currentDevice = ref(null)

const devices = ref([
  { id: 'CHG-01', name: '虹桥站 1 号液冷超充桩', status: '充电中', load: 84, starred: true },
  { id: 'CHG-02', name: '嘉定站 4 号快充终端', status: '空闲', load: 12, starred: false },
  { id: 'CHG-03', name: '深圳湾站 V2G 双向桩', status: '高负载', load: 95, starred: true },
])

const actions = [
  { name: '下发智能降功率保护' },
  { name: '远程拉取网关诊断日志' },
  { name: '软重启通讯模组' },
]

const filtered = computed(() =>
  devices.value.filter((d) => {
    const hitKw = !keyword.value.trim() || d.name.includes(keyword.value.trim()) || d.id.includes(keyword.value.trim())
    const hitFilter = filter.value === 'all' || (filter.value === 'star' ? d.starred : d.status === filter.value)
    return hitKw && hitFilter
  }),
)

function openActions(item) {
  currentDevice.value = item
  sheetOpen.value = true
}
function onSelectAction(action) {
  if (currentDevice.value) {
    Message.success(`已对 ${currentDevice.value.id} 执行：${action.name}`)
  }
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="终端设备状态卡片" :show-back="false">
        实时负载进度监控与底部动作面板远程控制指令
      </mp-page-header>
    </mp-card>

    <mp-search v-model="keyword" placeholder="搜索终端名称或编号" />

    <mp-radio-group
      v-model="filter"
      variant="enclosed"
      size="sm"
      :options="[
        { label: '全部', value: 'all' },
        { label: '重点关注', value: 'star' },
        { label: '高负载', value: '高负载' },
      ]"
    />

    <mp-empty v-if="!filtered.length" description="暂无匹配的终端卡片" />

    <mp-space v-else direction="column" block size="sm">
      <mp-card v-for="item in filtered" :key="item.id" :title="item.name" :subtitle="item.id">
        <template #title-action>
          <mp-tag :color="item.status === '高负载' ? 'red' : item.status === '充电中' ? 'brand' : 'green'" size="sm">
            {{ item.status }}
          </mp-tag>
        </template>
        <mp-progress :percent="item.load" :status="item.load > 90 ? 'danger' : 'primary'" />
        <template #footer>
          <mp-space>
            <mp-button size="sm" variant="outline" @click="item.starred = !item.starred">
              {{ item.starred ? '取消关注' : '关注' }}
            </mp-button>
            <mp-button size="sm" status="primary" variant="default" @click="openActions(item)">远程指令</mp-button>
          </mp-space>
        </template>
      </mp-card>
    </mp-space>

    <mp-action-sheet
      v-model:open="sheetOpen"
      :title="`远程控制 · ${currentDevice?.id || ''}`"
      :actions="actions"
      safe-area
      @select="onSelectAction"
    />
  </mp-space>
</template>
