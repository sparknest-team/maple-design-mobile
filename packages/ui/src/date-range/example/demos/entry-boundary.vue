<script setup lang="ts">
import { ref } from 'vue'
import type { DateValue } from '@maple-design/ui-vue'

const limited = ref(true)
const blockEnd20 = ref(false)
const disabledEnd = (date: Date, side: 'start' | 'end') => side === 'end' && blockEnd20.value && date.getDate() === 20
const fieldValue = ref<DateValue[]>(['2025-02-12', '2025-02-14'])
const panelValue = ref<DateValue[]>(['2025-02-12', '2025-02-14'])
const week = ref<0 | 1 | 6>(1)
</script>

<template>
  <div class="entry-demo">
    <p>仅允许选择 2025 年 2 月；移除限制不会改变已有选中值。</p>
    <mp-button @click="limited = !limited">{{ limited ? '移除日期限制' : '恢复日期限制' }}</mp-button>
    <p>切换周起始日：表头与日期列一起更新，不改变选中值。</p>
    <mp-radio-group
      v-model="week"
      variant="enclosed"
      size="sm"
      aria-label="周起始日"
      :options="[
        { label: '周日起始', value: 0 },
        { label: '周一起始', value: 1 },
        { label: '周六起始', value: 6 },
      ]"
    />
    <div>
      <p>范围字段：管理输入、浮层和确认流程。</p>
      <mp-date-range
        v-model="fieldValue"
        edit-mode="direct"
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        :day-start-of-week="week"
      />
    </div>
    <div>
      <p>范围面板：日历按所选周起始日排列，点击确认后才提交。</p>
      <mp-checkbox v-model="blockEnd20" edit-mode="direct">禁用20日结束（不改已提交值）</mp-checkbox>
      <mp-date-range-picker
        range-grouping="endpoint"
        v-model="panelValue"
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        editMode="calendar"
        :day-start-of-week="week"
        :disable-confirm="false"
        :disabled-date="disabledEnd"
      >
        <template #actions="{ confirm, disabled }">
          <mp-button :disabled="disabled" @click="confirm">提交日期范围</mp-button>
        </template>
      </mp-date-range-picker>
      <p>已提交：{{ panelValue.join(' ~ ') }}</p>
    </div>
  </div>
</template>

<style scoped>
.entry-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
