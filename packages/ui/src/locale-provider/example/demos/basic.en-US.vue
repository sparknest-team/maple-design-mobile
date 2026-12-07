<script setup lang="ts">
import { computed, ref } from 'vue'

const custom = ref(false)
const messages = {
  'zh-CN': { emptyDescription: 'No data' },
  'en-US': { emptyDescription: 'No data' },
}
const activeMessages = computed(() =>
  custom.value
    ? {
        'zh-CN': { emptyDescription: 'Custom empty state' },
        'en-US': { emptyDescription: 'Custom no data' },
      }
    : messages,
)
</script>

<template>
  <mp-checkbox v-model="custom">Custom messages</mp-checkbox>
  <mp-locale-provider locale="zh-CN" :messages="activeMessages">
    <mp-empty />
  </mp-locale-provider>
  <mp-locale-provider locale="en-US" :messages="activeMessages">
    <mp-empty />
  </mp-locale-provider>
</template>
