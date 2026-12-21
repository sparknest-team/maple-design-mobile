<script setup>
import { computed, reactive, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const cluster = ref('east-sh')
const popupOpen = ref(false)
const editItem = reactive({ id: '', name: '', limit: 85 })

const clusterOptions = [
  {
    label: '华东运营大区',
    value: 'east',
    children: [
      { label: '上海超充集群', value: 'east-sh' },
      { label: '江苏换电集群', value: 'east-js' },
    ],
  },
  {
    label: '华南运营大区',
    value: 'south',
    children: [{ label: '广深高速干线群', value: 'south-gd' }],
  },
]

const strategies = ref([
  { id: 'R-01', cluster: 'east-sh', name: '枪线过温自动降功率 (°C)', limit: 85, enabled: true },
  { id: 'R-02', cluster: 'east-sh', name: '电池仓夜间 SOC 均衡目标 (%)', limit: 92, enabled: true },
  { id: 'R-03', cluster: 'east-js', name: '换电排队繁忙预警阈值 (%)', limit: 80, enabled: true },
  { id: 'R-04', cluster: 'south-gd', name: '微网储能峰段放电上限 (%)', limit: 75, enabled: false },
])

const scopedList = computed(() => strategies.value.filter((s) => s.cluster === cluster.value))

function toggleSwitch(item, val) {
  item.enabled = val
  Message.info(`${item.name} 已${val ? '启用' : '停用'}`)
}
function openTune(item) {
  Object.assign(editItem, { id: item.id, name: item.name, limit: item.limit })
  popupOpen.value = true
}
function saveTune() {
  const target = strategies.value.find((s) => s.id === editItem.id)
  if (target) {target.limit = editItem.limit}
  popupOpen.value = false
  Message.success(`阈值已更新为 ${editItem.limit}`)
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="区域集群移动策略配置" :show-back="false">
        通过 Cascader 级联弹层定位集群，替代桌面端左侧目录树
      </mp-page-header>
    </mp-card>

    <mp-card>
      <mp-form layout="horizontal" label-col-flex="5rem">
        <mp-form-item label="目标集群">
          <mp-cascader v-model="cluster" :options="clusterOptions" placeholder="选择区域运营集群" />
        </mp-form-item>
      </mp-form>
    </mp-card>

    <mp-section title="生效策略清单">
      <mp-space direction="column" block size="sm">
        <mp-card v-for="item in scopedList" :key="item.id" :title="item.name" :subtitle="`${item.id} · 当前阈值：${item.limit}`">
          <template #title-action>
            <mp-switch :model-value="item.enabled" @change="(v) => toggleSwitch(item, v)" />
          </template>
          <template #footer>
            <mp-button size="sm" variant="outline" block @click="openTune(item)">调整阈值参数</mp-button>
          </template>
        </mp-card>
      </mp-space>
    </mp-section>

    <mp-popup v-model:open="popupOpen" placement="bottom">
      <mp-card :title="`阈值微调 · ${editItem.id}`">
        <mp-space direction="column" block size="md">
          <mp-cell title="策略项" border>{{ editItem.name }}</mp-cell>
          <mp-cell :title="`设定值：${editItem.limit}`">
            <mp-slider v-model="editItem.limit" :min="50" :max="100" />
          </mp-cell>
        </mp-space>
        <template #footer>
          <mp-space direction="column" block size="xs">
            <mp-button status="primary" variant="default" block @click="saveTune">确认下发</mp-button>
            <mp-button variant="outline" block @click="popupOpen = false">取消</mp-button>
          </mp-space>
        </template>
      </mp-card>
    </mp-popup>
  </mp-space>
</template>
