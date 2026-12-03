<script setup lang="ts">
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const variants = ['default', 'standard', 'text', 'outline', 'tonal'] as const
const statuses = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const
const variant = ref<(typeof variants)[number]>('default')
const loading = ref(false)
const overlay = ref(false)
const overlayOpacity = ref<number | null>(0.6)
const loadingSeconds = ref<number | null>(3)
const status = ref<(typeof statuses)[number]>('default')

function showMessage() {
  const options = {
    id: 'appearance',
    variant: variant.value,
    status: status.value,
    content: '消息预览',
    overlay: overlay.value,
    overlayStyle: { backgroundColor: `rgba(0, 0, 0, ${overlayOpacity.value ?? 0.6})` },
    closable: true,
    resetOnUpdate: true,
  }
  if (loading.value) {
    Message.loading({ ...options, duration: (loadingSeconds.value ?? 0) * 1000 })
  } else {
    Message(options)
  }
}
</script>

<template>
  <mp-space direction="column">
    <mp-radio-group
      v-model="variant"
      aria-label="消息变体"
      :options="variants.map((value) => ({ label: value, value }))"
    />
    <mp-radio-group
      v-model="status"
      aria-label="消息状态"
      :options="statuses.map((value) => ({ label: value, value }))"
    />
    <mp-checkbox v-model="loading">显示加载图标</mp-checkbox>
    <mp-form-item v-if="loading" label="加载提示时长（秒，0 表示常驻）">
      <mp-input-number v-model="loadingSeconds" :min="0" :step="0.5" aria-label="加载提示时长（秒，0 表示常驻）" />
    </mp-form-item>
    <mp-checkbox v-model="overlay">显示遮罩</mp-checkbox>
    <mp-form-item v-if="overlay" label="遮罩不透明度">
      <mp-input-number v-model="overlayOpacity" :min="0" :max="1" :step="0.1" aria-label="遮罩不透明度" />
    </mp-form-item>
    <mp-button @click="showMessage">显示消息</mp-button>
  </mp-space>
</template>
