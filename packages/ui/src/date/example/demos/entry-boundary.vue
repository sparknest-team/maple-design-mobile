<script setup lang="ts">
import { ref } from 'vue'

const limited = ref(true)
const fieldValue = ref<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>(
  '2025-02-12',
)
const panelValue = ref<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>(
  '2025-02-12',
)
const week = ref<0 | 1 | 6>(1)
const mode = ref<'picker' | 'scroll' | 'page'>('scroll')
</script>

<template>
  <div class="entry-demo">
    <p>仅允许选择 2025 年 2 月；移除限制不会改变已有选中值。</p>
    <mp-button @click="limited = !limited">{{ limited ? '移除日期限制' : '恢复日期限制' }}</mp-button>
    <p>根 interactive-mode 选择面板交互模式；date-picker-props 只配置面板细节，不传嵌套 interactive-mode。</p>
    <mp-radio-group
      v-model="mode"
      variant="enclosed"
      size="sm"
      aria-label="交互模式"
      :options="[
        { label: '滚轮', value: 'picker' },
        { label: '滚动日历', value: 'scroll' },
        { label: '翻页日历', value: 'page' },
      ]"
    />
    <p>切换周起始日时，表头与日期列一起更新，不改变选中值。</p>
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
      <p>字段：管理输入与浮层；面板参数放在 date-picker-props。</p>
      <mp-date
        v-model="fieldValue"
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        :interactive-mode="mode"
        :date-picker-props="{ dayStartOfWeek: week }"
        placeholder="选择日期"
      />
    </div>
    <div>
      <p>纯面板：直接嵌入页面，不使用 open / popup-container。</p>
      <mp-date-picker
        v-model="panelValue"
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        :interactive-mode="mode"
        :day-start-of-week="week"
        :disable-confirm="false"
      />
      <p>已提交：{{ panelValue }}</p>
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
