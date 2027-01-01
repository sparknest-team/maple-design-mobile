<script setup lang="ts">
import { computed, ref } from 'vue'
import { Locale } from '@maple-design/ui-vue'

const options = [
  { code: 'zh-CN', label: '简体中文' },
  { code: 'en-US', label: 'English' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'ja-JP', label: '日本語' },
  { code: 'fa-IR', label: 'فارسی (RTL)' },
] as const

const activeIndex = ref(0)
const activeCode = computed(() => options[activeIndex.value].code)
const customEmpty = ref(false)
const activeDir = computed(() => (activeCode.value === 'fa-IR' ? 'rtl' : 'ltr'))

const baseMessages = {
  'zh-CN': Locale.zhCN,
  'en-US': Locale.enUS,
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
          emptyDescription: `[自定义] ${activeCode.value} 暂无记录`,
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

    <mp-checkbox v-model="customEmpty">覆盖当前语言空状态文案</mp-checkbox>

    <mp-locale-provider :locale="activeCode" :messages="activeMessages" :dir="activeDir">
      <mp-space direction="column" size="sm" block>
        <mp-alert closable status="info">
          当前子树语言：{{ activeCode }}（方向：{{ activeDir.toUpperCase() }}）
        </mp-alert>
        <mp-pagination :total="86" show-total simple />
        <mp-empty />
      </mp-space>
    </mp-locale-provider>
  </mp-space>
</template>
