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
    content: 'Message preview',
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
      aria-label="Message variant"
      :options="variants.map((value) => ({ label: value, value }))"
    />
    <mp-radio-group
      v-model="status"
      aria-label="Message status"
      :options="statuses.map((value) => ({ label: value, value }))"
    />
    <mp-checkbox v-model="loading">Show loading icon</mp-checkbox>
    <mp-form-item v-if="loading" label="Loading duration (seconds, 0 keeps the message open)">
      <mp-input-number
        v-model="loadingSeconds"
        :min="0"
        :step="0.5"
        aria-label="Loading duration (seconds, 0 keeps the message open)"
      />
    </mp-form-item>
    <mp-checkbox v-model="overlay">Show overlay</mp-checkbox>
    <mp-form-item v-if="overlay" label="Overlay opacity">
      <mp-input-number v-model="overlayOpacity" :min="0" :max="1" :step="0.1" aria-label="Overlay opacity" />
    </mp-form-item>
    <mp-button @click="showMessage">Show message</mp-button>
  </mp-space>
</template>
