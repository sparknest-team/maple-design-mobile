<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const category = ref('all')

const scenarios = [
  { slug: 'dashboard', group: 'base', tag: '看板', title: '工作台看板', summary: '值班通知栏、下拉刷新 2×2 指标宫格与待办快捷处置。' },
  { slug: 'list', group: 'base', tag: '列表', title: '查询列表页', summary: '顶部搜索、状态标签切换、左滑快捷操作与底部筛选弹层。' },
  { slug: 'card', group: 'base', tag: '卡片', title: '资源卡片页', summary: '单列高可读场站/设备卡片、负载进度与 ActionSheet 快捷控制。' },
  { slug: 'detail', group: 'base', tag: '详情', title: '业务详情页', summary: 'Section + Cell 纵向分组、核验清单/时间线切换与安全区底栏。' },
  { slug: 'form', group: 'base', tag: '表单', title: '分步表单页', summary: '移动端分步录入、人员与日期弹层选择、草稿恢复与提交重试。' },
  { slug: 'result', group: 'base', tag: '反馈', title: '结果与异常页', summary: '全屏操作结果、弱网失败重试、403 权限申请与空状态引导。' },
  { slug: 'alarm', group: 'biz', tag: '运维', title: '告警与工单运维', summary: '紧急告警提醒、左滑一键接单、Popup 现场拍照上报与转派。' },
  { slug: 'approval', group: 'biz', tag: '流程', title: '审批与流程流转', summary: '待审/已审切换、单据详情弹层、流程步骤与一键通过/驳回。' },
  { slug: 'warehouse', group: 'biz', tag: '资产', title: '仓配与资产流转', summary: '出入库任务单、模拟扫码录入 SN 码、数量核验与异常上报。' },
  { slug: 'strategy', group: 'biz', tag: '配置', title: '树形分类与策略配置', summary: 'Cascader 级联定位设备组、策略行内开关与阈值弹层微调。' },
  { slug: 'schedule', group: 'biz', tag: '排期', title: '巡检计划与排期', summary: '班次日期快切、今日巡检点位打卡核验与 Signature 手写签字交接。' },
]

const visibleScenarios = computed(() =>
  category.value === 'all' ? scenarios : scenarios.filter((item) => item.group === category.value),
)

function open(slug) {
  const lang = route.path.startsWith('/en-US/') ? 'en-US' : 'zh-CN'
  router.push(`/${lang}/practices/${slug}/`)
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="移动端业务场景与最佳实践" :show-back="false">
        面向现场运维、移动审批、仓配作业与巡检的 11 类触控原生页面范式
      </mp-page-header>
    </mp-card>

    <mp-radio-group
      v-model="category"
      variant="enclosed"
      size="sm"
      :options="[
        { label: '全部 (11)', value: 'all' },
        { label: '通用基础 (6)', value: 'base' },
        { label: '核心业务 (5)', value: 'biz' },
      ]"
    />

    <mp-space direction="column" block size="sm">
      <mp-card v-for="item in visibleScenarios" :key="item.slug" :title="item.title" :description="item.summary">
        <template #title-action>
          <mp-tag :color="item.group === 'biz' ? 'brand' : 'gray'" size="sm">{{ item.tag }}</mp-tag>
        </template>
        <template #footer>
          <mp-button status="primary" variant="default" size="sm" block @click="open(item.slug)">打开{{ item.title }}</mp-button>
        </template>
      </mp-card>
    </mp-space>
  </mp-space>
</template>
