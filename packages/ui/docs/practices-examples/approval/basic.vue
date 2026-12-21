<script setup>
import { computed, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const tab = ref('pending')
const popupOpen = ref(false)
const current = ref(null)
const remark = ref('')

const orders = ref([
  {
    id: 'APR-301',
    title: '华东超充站高峰服务费调整',
    applicant: '陈琳 · 场站运营组',
    detail: '0.45 → 0.38 元/kWh',
    status: '待审批',
    step: 2,
    comment: '',
  },
  {
    id: 'APR-302',
    title: '嘉定仓液冷枪线应急申领',
    applicant: '吴甲明 · 现场排障组',
    detail: '申领 4 套液冷终端组件',
    status: '待审批',
    step: 2,
    comment: '',
  },
  {
    id: 'APR-300',
    title: 'OCC 看板只读权限申请',
    applicant: '孟帅 · 平台架构组',
    detail: '角色 occ:viewer',
    status: '已通过',
    step: 3,
    comment: '同意授权',
  },
])

const visibleOrders = computed(() =>
  orders.value.filter((o) => (tab.value === 'pending' ? o.status === '待审批' : o.status !== '待审批')),
)

function openDetail(item) {
  current.value = item
  remark.value = ''
  popupOpen.value = true
}
function decide(pass) {
  if (!current.value) {return}
  if (!pass && !remark.value.trim()) {
    return Message.warning('驳回时请填写修改意见')
  }
  current.value.status = pass ? '已通过' : '已驳回'
  current.value.step = pass ? 3 : 2
  current.value.comment = remark.value.trim() || '同意执行'
  popupOpen.value = false
  Message.success(`${current.value.id} ${current.value.status}`)
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="移动流程审批中心" :show-back="false">
        碎片化快速核对变更摘要、查看纵向审批链路并签署意见
      </mp-page-header>
    </mp-card>

    <mp-tabs v-model="tab" tab-list-aria-label="审批状态">
      <mp-tab-pane name="pending" title="待我审批" />
      <mp-tab-pane name="done" title="我已处理" />
    </mp-tabs>

    <mp-empty v-if="!visibleOrders.length" description="暂无待审批单据" />

    <mp-space v-else direction="column" block size="sm">
      <mp-card v-for="item in visibleOrders" :key="item.id" :title="item.title" :subtitle="`${item.applicant} · ${item.detail}`">
        <template #title-action>
          <mp-tag :color="item.status === '已通过' ? 'green' : item.status === '已驳回' ? 'red' : 'brand'" size="sm">
            {{ item.status }}
          </mp-tag>
        </template>
        <template #footer>
          <mp-button
            size="sm"
            :status="item.status === '待审批' ? 'primary' : 'default'"
            :variant="item.status === '待审批' ? 'default' : 'outline'"
            block
            @click="openDetail(item)"
          >
            {{ item.status === '待审批' ? '去审批' : '查看详情' }}
          </mp-button>
        </template>
      </mp-card>
    </mp-space>

    <mp-popup v-model:open="popupOpen" placement="bottom">
      <mp-card v-if="current" :title="current.title">
        <mp-space direction="column" block size="sm">
          <mp-steps
            orientation="vertical"
            :model-value="current.step"
            :status="current.status === '已通过' ? 'finish' : current.status === '已驳回' ? 'error' : 'process'"
          >
            <mp-step description="申请人已提交变更明细">发起审批申请</mp-step>
            <mp-step description="部门主管核对影响范围与权限">主管复核审批</mp-step>
            <mp-step description="系统自动下发配置并归档">策略归档生效</mp-step>
          </mp-steps>
          <mp-cell title="单据编号" border>{{ current.id }}</mp-cell>
          <mp-cell title="申请人" border>{{ current.applicant }}</mp-cell>
          <mp-cell title="变更摘要" border>{{ current.detail }}</mp-cell>
          <mp-cell v-if="current.comment" title="签署意见">{{ current.comment }}</mp-cell>
          <mp-textarea v-if="current.status === '待审批'" v-model="remark" placeholder="填写审批意见（驳回必填）" />
        </mp-space>
        <template #footer>
          <mp-space v-if="current.status === '待审批'" direction="column" block size="xs">
            <mp-button status="primary" variant="default" block @click="decide(true)">审批通过</mp-button>
            <mp-button status="danger" variant="outline" block @click="decide(false)">驳回修改</mp-button>
          </mp-space>
          <mp-button v-else variant="outline" block @click="popupOpen = false">关闭</mp-button>
        </template>
      </mp-card>
    </mp-popup>
  </mp-space>
</template>
