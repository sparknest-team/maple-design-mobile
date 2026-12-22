<template>
  <div class="mp-date-panel__mode-switch" role="group">
    <button
      v-if="showQuick"
      type="button"
      class="mp-date-panel__mode-button mp-date-panel__mode-button--quick"
      data-mode="quick"
      :aria-pressed="Boolean(quickOpen)"
      :disabled="quickDisabled"
      @click="emit('select-quick')"
    >
      {{ quickLabel }}
    </button>
    <template v-if="endpointMode">
      <button
        type="button"
        class="mp-date-panel__mode-button mp-date-panel__endpoint-tab"
        data-mode="start"
        data-range-endpoint="0"
        :aria-pressed="!quickOpen && activeEndpoint === 0"
        :disabled="Boolean(locked?.[0])"
        @click="emit('select-endpoint', 0)"
      >
        {{ startLabel }}
      </button>
      <button
        type="button"
        class="mp-date-panel__mode-button mp-date-panel__endpoint-tab"
        data-mode="end"
        data-range-endpoint="1"
        :aria-pressed="!quickOpen && activeEndpoint === 1"
        :disabled="Boolean(locked?.[1])"
        @click="emit('select-endpoint', 1)"
      >
        {{ endLabel }}
      </button>
    </template>
    <button
      v-else
      type="button"
      class="mp-date-panel__mode-button mp-date-panel__mode-button--custom"
      data-mode="custom"
      :aria-pressed="!quickOpen"
      :disabled="customDisabled"
      @click="emit('select-custom')"
    >
      {{ customLabel }}
    </button>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { injectLocaleProvider } from '../locale-provider/provide'
import { dateText as t } from '../locale/date-text'
import { createNamespace } from '../utils/components'

defineOptions({ name: createNamespace('date-panel-mode-switch').name })
defineProps<{
  showQuick?: boolean
  quickOpen?: boolean
  quickDisabled?: boolean
  customDisabled?: boolean
  endpointMode?: boolean
  activeEndpoint?: 0 | 1
  locked?: readonly boolean[]
}>()
const emit = defineEmits<{
  'select-quick': []
  'select-custom': []
  'select-endpoint': [index: 0 | 1]
}>()
const { t: pt } = injectLocaleProvider()
const translate = (key: string, fallback: string) => pt?.(key) ?? t(key) ?? fallback
const quickLabel = computed(() => translate('dateQuick.tab', '快捷'))
const customLabel = computed(() => translate('dateQuick.custom', '自定义'))
const startLabel = computed(() => translate('fieldPresentation.rangeStart', '开始'))
const endLabel = computed(() => translate('fieldPresentation.rangeEnd', '结束'))
</script>
