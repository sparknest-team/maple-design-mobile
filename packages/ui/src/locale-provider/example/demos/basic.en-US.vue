<script setup lang="ts">
import { computed, ref } from 'vue'
import { Locale } from '@maple-design/ui-vue'

const options = [
  { code: 'en-US', label: 'English' },
  { code: 'zh-CN', label: 'Simplified Chinese' },
  { code: 'zh-TW', label: 'Traditional Chinese' },
  { code: 'ja-JP', label: 'Japanese' },
  { code: 'fa-IR', label: 'Persian (RTL)' },
] as const

const activeIndex = ref(0)
const activeCode = computed(() => options[activeIndex.value].code)
const customEmpty = ref(false)
const activeDir = computed(() => (activeCode.value === 'fa-IR' ? 'rtl' : 'ltr'))

const baseMessages = {
  'en-US': Locale.enUS,
  'zh-CN': Locale.zhCN,
  'zh-TW': Locale.zhTW,
  'ja-JP': Locale.jaJP,
  'fa-IR': Locale.faIR,
}

const activeMessages = computed(() =>
  customEmpty.value
    ? {
        ...baseMessages,
        [activeCode.value]: {
          ...baseMessages[activeCode.value],
          emptyDescription: `[Custom] No records (${activeCode.value})`,
        },
      }
    : baseMessages,
)
</script>

<template>
  <mp-space direction="column" size="sm" block>
    <mp-space wrap size="xs">
      <mp-button
        v-for="(item, idx) in options"
        :key="item.code"
        size="sm"
        :status="activeIndex === idx ? 'primary' : 'default'"
        :variant="activeIndex === idx ? 'default' : 'outline'"
        :aria-pressed="activeIndex === idx"
        @click="activeIndex = idx"
      >
        {{ item.label }}
      </mp-button>
    </mp-space>

    <mp-checkbox v-model="customEmpty">Override empty-state description</mp-checkbox>

    <mp-locale-provider :locale="activeCode" :messages="activeMessages" :dir="activeDir">
      <mp-space direction="column" size="sm" block>
        <mp-alert closable status="info">
          Active subtree locale: {{ activeCode }} (direction: {{ activeDir.toUpperCase() }})
        </mp-alert>
        <mp-pagination :total="86" show-total simple />
        <mp-empty />
      </mp-space>
    </mp-locale-provider>
  </mp-space>
</template>
