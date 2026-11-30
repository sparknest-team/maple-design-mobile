<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { SectionVariant } from '@maple-design/ui-vue'

const variants = { 'heading-line': '标题线', plain: '仅标题', outline: '描边分区' }
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const sizeOptions = sizes.map((value) => ({ value, label: value.toUpperCase() }))
const size = ref<(typeof sizes)[number]>('md')
const editModeOptions = [
  { value: 'direct' as const, label: '直接编辑' },
  { value: 'popup' as const, label: '弹窗编辑' },
]
const editMode = ref<(typeof editModeOptions)[number]['value']>('direct')
const variant = ref<SectionVariant>('heading-line')
const itemDivider = ref(true)
const showDetails = ref(true)
const showMarker = ref(true)
const variantOptions = computed(() =>
  (['heading-line', 'plain', 'outline'] as const).map((value) => ({ value, label: variants[value] })),
)
const model = reactive({
  event: '',
  level: '3',
  tags: [],
  remote: ['review'],
  onsite: ['review'],
  safety: '',
  points: '1',
  skill: 'L3',
  certificates: ['electric', 'entry', 'height', 'high'],
})
const eventOptions = [
  { value: 'abnormal', label: '多元异常' },
  { value: 'equipment', label: '设备故障' },
  { value: 'network', label: '网络中断' },
  { value: 'power', label: '电力中断' },
  { value: 'sensor', label: '传感器告警' },
]
const levelOptions = [
  { value: '1', label: '一级' },
  { value: '2', label: '二级' },
  { value: '3', label: '三级' },
  { value: '4', label: '四级' },
  { value: '5', label: '五级' },
]
const tagsOptions = [
  { value: 'review', label: '待审核' },
  { value: 'urgent', label: '紧急' },
  { value: 'repeat', label: '重复发生' },
  { value: 'external', label: '外部协作' },
  { value: 'followup', label: '待回访' },
]
const remoteOptions = [
  { value: 'review', label: '复核告警' },
  { value: 'logs', label: '检查日志' },
  { value: 'metrics', label: '核对指标' },
  { value: 'contact', label: '联系值班员' },
  { value: 'dispatch', label: '派发工单' },
]
const onsiteOptions = [
  { value: 'review', label: '现场核验' },
  { value: 'inspect', label: '巡检设备' },
  { value: 'isolate', label: '隔离故障' },
  { value: 'replace', label: '更换部件' },
  { value: 'retest', label: '恢复测试' },
]
const skillOptions = ['L1', 'L2', 'L3', 'L4', 'L5'].map((value) => ({ value, label: value }))
const certificateOptions = computed(() => [
  { value: 'electric', label: '低压电工证' },
  { value: 'entry', label: '进仓许可' },
  { value: 'height', label: '登高证' },
  { value: 'high', label: '高压电工证' },
  { value: 'welding', label: '焊接作业证' },
])
</script>

<template>
  <div data-section-demo="variants">
    <mp-form layout="vertical">
      <mp-form-item label="表单尺寸">
        <mp-radio-group v-model="size" :options="sizeOptions" aria-label="表单尺寸" />
      </mp-form-item>
      <mp-form-item label="编辑模式">
        <mp-radio-group v-model="editMode" :options="editModeOptions" aria-label="编辑模式" />
      </mp-form-item>
      <mp-form-item label="分组风格">
        <mp-radio-group v-model="variant" :options="variantOptions" aria-label="分组风格" />
      </mp-form-item>
      <mp-form-item label="展示选项">
        <mp-space wrap>
          <mp-checkbox v-model="itemDivider">字段分割线</mp-checkbox>
          <mp-checkbox v-model="showDetails">显示处置要点</mp-checkbox>
          <mp-checkbox v-model="showMarker">显示标题标记</mp-checkbox>
        </mp-space>
      </mp-form-item>
    </mp-form>
    <p>切换风格会保留已填内容。描边分区使用外框表示分组范围。</p>

    <mp-form
      :size="size"
      :item-divider="itemDivider"
      :model="model"
      layout="horizontal"
      label-col-flex="7rem"
      :edit-mode="editMode"
    >
      <mp-form-item field="event" :rules="[(value: unknown) => !!value || '请选择事件类型']" label="事件类型" required>
        <mp-select v-model="model.event" clearable :options="eventOptions" />
      </mp-form-item>
      <mp-form-item field="level" :rules="[(value: unknown) => !!value || '请选择事件级别']" label="事件级别" required>
        <mp-select v-model="model.level" :options="levelOptions" />
      </mp-form-item>
      <mp-form-item field="tags" label="标签">
        <mp-select v-model="model.tags" multiple :options="tagsOptions" />
      </mp-form-item>
      <mp-form-item field="remote" label="远程处置SOP">
        <mp-select v-model="model.remote" clearable multiple :options="remoteOptions" />
      </mp-form-item>

      <mp-section title="现场处置" :variant="variant" :show-marker="showMarker">
        <mp-form-item field="onsite" label="现场处置SOP">
          <mp-select v-model="model.onsite" multiple :options="onsiteOptions" />
        </mp-form-item>
        <mp-form-item
          field="safety"
          required
          :rules="[(value: string) => !!value?.trim() || '请填写安全须知']"
          label="安全须知"
        >
          <mp-textarea v-model="model.safety" :max-length="200" show-word-limit />
        </mp-form-item>
        <mp-form-item v-if="showDetails" field="points" label="处置要点">
          <mp-textarea v-model="model.points" :max-length="200" show-word-limit />
        </mp-form-item>
      </mp-section>
      <mp-divider v-if="variant !== 'outline'" />

      <mp-form-item field="skill" label="技能等级">
        <mp-select v-model="model.skill" :options="skillOptions" />
      </mp-form-item>
      <mp-form-item field="certificates" label="作业证">
        <mp-select v-model="model.certificates" multiple :options="certificateOptions" />
      </mp-form-item>
      <mp-button html-type="submit" status="primary">提交</mp-button>
    </mp-form>
  </div>
</template>
