<script setup>
import { reactive, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'
import { usePracticeData } from '../shared/usePracticeData.js'
import { usePracticeNavigation } from '../shared/usePracticeNavigation.js'

const { workspace, savedDraft } = usePracticeData()
const { go } = usePracticeNavigation()

const step = ref(0)
const roadmapOpen = ref(false)
const simulateFail = ref(false)
const submitError = ref('')
const createdKey = ref('')

const people = [
  { label: '孟帅（平台架构组）', value: '孟帅' },
  { label: '吴甲明（现场排障组）', value: '吴甲明' },
  { label: '陈琳（场站运营组）', value: '陈琳' },
]

const form = reactive({
  name: '',
  owner: '孟帅',
  category: '现场运营',
  budget: 24000,
  period: ['2026-12-22', '2027-01-10'],
})

function saveDraft() {
  savedDraft.value = { ...form, period: [...(form.period || [])] }
  Message.success('草稿已保存，离开后可随时恢复')
}
function restoreDraft() {
  if (!savedDraft.value) {return}
  Object.assign(form, savedDraft.value)
  Message.info('已恢复上次保存的草稿')
}
function nextStep() {
  if (step.value === 0 && (!form.name.trim() || !form.owner)) {
    return Message.warning('请填写完整的项目名称并选择负责人')
  }
  if (step.value === 1 && (Number(form.budget) < 0 || !form.period?.length)) {
    return Message.warning('请确认预算金额与执行起止日期')
  }
  submitError.value = ''
  step.value += 1
}
function submitForm() {
  if (simulateFail.value) {
    submitError.value = '弱网请求超时，关闭模拟开关后可直接重试提交'
    return
  }
  const saved = workspace.save({
    name: form.name.trim(),
    owner: form.owner,
    category: form.category,
    budget: Number(form.budget),
    startDate: form.period[0],
    dueDate: form.period[1],
    description: '移动端分步申请创建',
  })
  savedDraft.value = null
  submitError.value = ''
  createdKey.value = saved?.key || 'P-1009'
  step.value = 3
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="移动立项分步申请" :show-back="false">
        分步录入、草稿恢复与弱网失败就地重试
        <template v-if="step < 3" #footer>
          <mp-space wrap size="sm">
            <mp-button size="sm" variant="outline" @click="saveDraft">保存草稿</mp-button>
            <mp-button v-if="savedDraft" size="sm" variant="outline" @click="restoreDraft">恢复已存草稿</mp-button>
            <mp-button size="sm" variant="text" @click="roadmapOpen = true">查看完整流程说明</mp-button>
          </mp-space>
        </template>
      </mp-page-header>
    </mp-card>

    <mp-card v-if="step < 3">
      <mp-steps :model-value="step + 1">
        <mp-step>填写资料</mp-step>
        <mp-step>周期预算</mp-step>
        <mp-step>核对提交</mp-step>
      </mp-steps>
    </mp-card>

    <mp-card v-if="step === 0" title="第一步：填写立项基础资料">
      <mp-form :model="form" layout="horizontal" label-col-flex="5rem" item-divider>
        <mp-form-item label="项目名称" required>
          <mp-input v-model="form.name" variant="standard" placeholder="例如：虹桥站冬季勘察专项" clearable />
        </mp-form-item>
        <mp-form-item label="项目负责人" required>
          <mp-people-select v-model="form.owner" :options="people" placeholder="选择项目负责人" />
        </mp-form-item>
        <mp-form-item label="业务类型">
          <mp-select
            v-model="form.category"
            :options="[
              { label: '现场运营专项', value: '现场运营' },
              { label: '工程研发改造', value: '工程研发' },
            ]"
          />
        </mp-form-item>
      </mp-form>
      <template #footer>
        <mp-button status="primary" variant="default" block @click="nextStep">下一步：配置周期与预算</mp-button>
      </template>
    </mp-card>

    <mp-card v-else-if="step === 1" title="第二步：配置执行周期与预算">
      <mp-form :model="form" layout="horizontal" label-col-flex="5rem" item-divider>
        <mp-form-item label="预算金额" required>
          <mp-input-number v-model="form.budget" variant="standard" :min="0" :step="1000" />
        </mp-form-item>
        <mp-form-item label="执行周期" required>
          <mp-date-range v-model="form.period" />
        </mp-form-item>
      </mp-form>
      <template #footer>
        <mp-space direction="column" block size="xs">
          <mp-button status="primary" variant="default" block @click="nextStep">下一步：提交前信息核对</mp-button>
          <mp-button variant="outline" block @click="step = 0">返回上一步</mp-button>
        </mp-space>
      </template>
    </mp-card>

    <mp-card v-else-if="step === 2" title="第三步：提交前汇总信息核对">
      <mp-space direction="column" block size="sm">
        <mp-alert v-if="submitError" status="danger" :title="submitError" />
        <mp-cell title="项目名称" border>{{ form.name }}</mp-cell>
        <mp-cell title="项目负责人" border>{{ form.owner }}</mp-cell>
        <mp-cell title="业务类型" border>{{ form.category }}</mp-cell>
        <mp-cell title="预算金额" border>{{ Number(form.budget).toLocaleString('zh-CN') }} 元</mp-cell>
        <mp-cell title="执行周期">{{ form.period.join(' 至 ') }}</mp-cell>
        <mp-checkbox v-model="simulateFail">模拟户外弱网请求超时失败</mp-checkbox>
      </mp-space>
      <template #footer>
        <mp-space direction="column" block size="xs">
          <mp-button status="primary" variant="default" block @click="submitForm">确认无误并提交申请</mp-button>
          <mp-button variant="outline" block @click="step = 1">返回修改周期与预算</mp-button>
        </mp-space>
      </template>
    </mp-card>

    <mp-card v-else>
      <mp-result status="success" title="立项申请已提交" :subtitle="`单据编号 ${createdKey} 已生成并自动清理本地草稿`">
        <template #extra>
          <mp-space direction="column" block size="xs">
            <mp-button status="primary" variant="default" block @click="go('detail')">查看业务详情页</mp-button>
            <mp-button variant="outline" block @click="step = 0">继续发起新申请</mp-button>
          </mp-space>
        </template>
      </mp-result>
    </mp-card>

    <mp-popup v-model:open="roadmapOpen" placement="bottom">
      <mp-card title="立项申请完整流程说明">
        <mp-steps
          orientation="vertical"
          :model-value="step + 1"
          :status="step === 3 ? 'finish' : 'process'"
        >
          <mp-step description="录入项目全称、归属业务线与现场负责人">填写立项基础资料</mp-step>
          <mp-step description="设定专项预算总额与计划起止日期区间">配置执行周期与预算</mp-step>
          <mp-step description="只读复核关键字段，弱网失败支持原位重试">提交前汇总信息核对</mp-step>
          <mp-step description="生成正式立项单号并清理会话草稿">查看申请办理结果回执</mp-step>
        </mp-steps>
        <template #footer>
          <mp-button variant="outline" block @click="roadmapOpen = false">我知道了</mp-button>
        </template>
      </mp-card>
    </mp-popup>
  </mp-space>
</template>
