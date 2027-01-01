<script setup lang="ts">
import { computed, ref } from 'vue'
import type { StepStatus, StepsSize, StepsType } from '@maple-design/ui-vue'

const current = ref(1)
const stepType = ref<StepsType>('default')
const stepSize = ref<StepsSize>('md')
const currentStatus = ref<StepStatus>('process')

const items = computed(() => [
  {
    title: '提交变更申请',
    description: '10:15 · 孟帅 提交华东超充集群峰谷配价策略变更单',
    detail: '已完成基础参数录入、生效场站范围圈选及历史电价对比快照归档。',
  },
  {
    title: '安全与冲突校验',
    description:
      currentStatus.value === 'error' && current.value === 1
        ? '校验阻断：检测到 2 座场站存在时段重叠规则，请修正后重试'
        : '10:16 · 规则引擎自动完成阈值边界与时段冲突扫描',
    detail: '系统自动校验功率上限、计费精度与相邻时段连续性，防止重叠计费。',
  },
  {
    title: '区域主管复核',
    description: '待华东运营负责人核对收益测算并签署审批意见',
    detail: '支持移动端一键审批通过、驳回修改或转交二级安全专员会签。',
  },
  {
    title: '分批下发终端生效',
    description: '按灰度批次推送至 42 座在网场站网关并生成审计流水',
    detail: '首批次 5 座站点验证回执正常后，自动完成全量场站策略切换。',
  },
])

const activeItem = computed(() => items.value[current.value] ?? items.value[0])
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-space wrap size="xs">
      <mp-radio-group
        v-model="stepType"
        variant="enclosed"
        size="sm"
        :options="[
          { label: '编号节点', value: 'default' },
          { label: '点状节点', value: 'dot' },
        ]"
      />
      <mp-radio-group
        v-model="stepSize"
        variant="enclosed"
        size="sm"
        :options="[
          { label: '标准 md', value: 'md' },
          { label: '紧凑 sm', value: 'sm' },
        ]"
      />
    </mp-space>

    <mp-radio-group
      v-model="currentStatus"
      variant="enclosed"
      size="sm"
      :options="[
        { label: '进行中', value: 'process' },
        { label: '异常阻断', value: 'error' },
        { label: '已完成', value: 'finish' },
      ]"
    />

    <mp-card>
      <mp-steps
        v-model="current"
        orientation="vertical"
        changeable
        :type="stepType"
        :size="stepSize"
        :status="currentStatus"
      >
        <mp-step v-for="item in items" :key="item.title" :title="item.title" :description="item.description" />
      </mp-steps>
    </mp-card>

    <mp-card :title="`阶段 ${current + 1} / ${items.length} · ${activeItem.title}`" :description="activeItem.detail">
      <template #title-action>
        <mp-tag :color="currentStatus === 'error' ? 'red' : currentStatus === 'finish' ? 'green' : 'brand'" size="sm">
          {{ currentStatus }}
        </mp-tag>
      </template>
      <template #footer>
        <mp-space block>
          <mp-button variant="outline" :disabled="current <= 0" @click="current -= 1">上一步</mp-button>
          <mp-button status="primary" variant="default" :disabled="current >= items.length - 1" @click="current += 1">
            下一步
          </mp-button>
        </mp-space>
      </template>
    </mp-card>
  </mp-space>
</template>
