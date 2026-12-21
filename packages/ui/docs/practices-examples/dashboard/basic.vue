<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const region = ref('all')
const refreshing = ref(false)
const powerKw = ref(18420)
let timer

onBeforeUnmount(() => clearTimeout(timer))

const todos = ref([
  { id: 'M-01', region: 'east', title: '虹桥站 2 号终端枪线复检', tag: '紧急', done: false },
  { id: 'M-02', region: 'south', title: '南山备件仓电池入库签收', tag: '常规', done: false },
  { id: 'M-03', region: 'east', title: '苏州园区夜间电价生效核验', tag: '常规', done: true },
])

const visibleTodos = computed(() =>
  todos.value.filter((t) => region.value === 'all' || t.region === region.value),
)
const pendingCount = computed(() => visibleTodos.value.filter((t) => !t.done).length)

function onRefresh() {
  clearTimeout(timer)
  timer = setTimeout(() => {
    powerKw.value += 160
    refreshing.value = false
    Message.success('指标已刷新')
  }, 600)
}
function finishTodo(item) {
  item.done = true
  Message.success('待办已完成')
}
</script>

<template>
  <mp-pull-refresh v-model="refreshing" @refresh="onRefresh">
    <mp-space direction="column" block size="md">
      <mp-notice-bar status="info" text="今日迎峰度冬保障：请重点关注高负载场站液冷终端温度。" />

      <mp-radio-group
        v-model="region"
        variant="enclosed"
        size="sm"
        :options="[
          { label: '全部辖区', value: 'all' },
          { label: '华东片区', value: 'east' },
          { label: '华南片区', value: 'south' },
        ]"
      />

      <mp-grid :cols="2" :col-gap="12" :row-gap="12">
        <mp-grid-item>
          <mp-card><mp-statistic title="在线场站" :value="region === 'all' ? 68 : 34" /></mp-card>
        </mp-grid-item>
        <mp-grid-item>
          <mp-card><mp-statistic title="实时负荷 (kW)" :value="powerKw" show-group-separator /></mp-card>
        </mp-grid-item>
        <mp-grid-item>
          <mp-card><mp-statistic title="待处理告警" :value="2" /></mp-card>
        </mp-grid-item>
        <mp-grid-item>
          <mp-card><mp-statistic title="待办任务" :value="pendingCount" /></mp-card>
        </mp-grid-item>
      </mp-grid>

      <mp-section title="终端在线构成">
        <mp-card>
          <mp-progress-group
            :max="68"
            show-text
            :items="[
              { label: '正常服务', value: 61, color: '#00b42a' },
              { label: '维护升级', value: 5, color: '#ff7d00' },
              { label: '离线待查', value: 2, color: '#f53f3f' },
            ]"
          />
        </mp-card>
      </mp-section>

      <mp-section title="今日现场待办">
        <mp-card>
          <mp-cell v-for="item in visibleTodos" :key="item.id" border>
            <mp-space justify="space-between" align="center" block>
              <mp-space align="center" size="xs">
                <mp-tag :color="item.done ? 'green' : item.tag === '紧急' ? 'red' : 'blue'" size="sm">
                  {{ item.done ? '已办' : item.tag }}
                </mp-tag>
                <mp-ellipsis>{{ item.title }}</mp-ellipsis>
              </mp-space>
              <mp-button v-if="!item.done" size="xs" status="primary" variant="outline" @click="finishTodo(item)">
                完成
              </mp-button>
            </mp-space>
          </mp-cell>
        </mp-card>
      </mp-section>
    </mp-space>
  </mp-pull-refresh>
</template>
