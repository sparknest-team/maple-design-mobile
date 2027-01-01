<script setup lang="ts">
import { computed, ref } from 'vue'
import type { MapValue } from '@maple-design/ui-vue'

type InteractionMode = 'editable' | 'readonly' | 'disabled' | 'read-pretty'
type TriggerEditMode = 'direct' | 'popup'

const interactionMode = ref<InteractionMode>('editable')
const editMode = ref<TriggerEditMode>('popup')
const showEditButton = ref(true)

const location = ref<MapValue | null>({
  longitude: 121.473701,
  latitude: 31.230416,
  name: '人民广场',
  address: '上海市黄浦区人民大道200号',
  province: '上海市',
  city: '上海市',
})

const isDisabled = computed(() => interactionMode.value === 'disabled')
const isReadonly = computed(() => interactionMode.value === 'readonly')
const isReadPretty = computed(() => interactionMode.value === 'read-pretty')
const isMapReadonly = computed(() => interactionMode.value === 'readonly' || interactionMode.value === 'read-pretty')

const modeHint = computed(() => {
  if (interactionMode.value === 'disabled') {
    return '当前为禁用态：MapSelect 与内联 Map 均锁定交互。'
  }
  if (interactionMode.value === 'readonly') {
    return '当前为只读态：内联 Map 仍可拖拽/缩放浏览，但禁止改点、定位与地址微调；MapSelect 保留回显且禁止打开弹层。'
  }
  if (interactionMode.value === 'read-pretty') {
    return '当前为阅读态：MapSelect 切换为纯阅读展示，内联 Map 同步处于只读浏览态。'
  }
  if (editMode.value === 'popup') {
    return '当前为可编辑态（popup）：展示为无边框参考行与右侧箭头，点击打开底部选点编辑抽屉（顶部标题与关闭按钮，底部清除与确认按钮）。'
  }
  return '当前为可编辑态（direct）：展示为标准表单触发器，点击打开底部选点编辑抽屉；内联 Map 支持检索、拖拽选点与地址微调。'
})
</script>

<template>
  <mp-space direction="column" align="stretch">
    <mp-space wrap align="center">
      <span>交互状态：</span>
      <mp-radio-group
        v-model="interactionMode"
        aria-label="交互状态"
        variant="enclosed"
        size="sm"
        :options="[
          { label: '可编辑', value: 'editable' },
          { label: '只读', value: 'readonly' },
          { label: '禁用', value: 'disabled' },
          { label: '阅读态', value: 'read-pretty' },
        ]"
      />
    </mp-space>

    <mp-space wrap align="center">
      <span>MapSelect 编辑触发：</span>
      <mp-radio-group
        v-model="editMode"
        aria-label="MapSelect 编辑触发模式"
        variant="enclosed"
        size="sm"
        :disabled="interactionMode !== 'editable'"
        :options="[
          { label: 'direct', value: 'direct' },
          { label: 'popup', value: 'popup' },
        ]"
      />
      <mp-space align="center" :size="8">
        <span>地址微调按钮：</span>
        <mp-switch v-model="showEditButton" aria-label="显示地址微调按钮" />
      </mp-space>
    </mp-space>

    <p role="status">
      {{ modeHint }} 当前位置：{{
        location ? `${location.name ? `${location.name} · ` : ''}${location.address || '-'}` : '未选择'
      }}
    </p>

    <mp-map-select
      v-model="location"
      :edit-mode="editMode"
      :disabled="isDisabled"
      :readonly="isReadonly"
      :read-pretty="isReadPretty"
      :show-edit-button="showEditButton"
      show-name
      clearable
      :empty-value="null"
      placeholder="选择地点"
    />

    <mp-map
      v-model="location"
      :disabled="isDisabled"
      :readonly="isMapReadonly"
      :show-edit-button="showEditButton"
      show-name
      style="height: 300px"
    />
  </mp-space>
</template>
