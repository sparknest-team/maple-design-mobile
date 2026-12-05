<script setup>
import { ref } from 'vue'

const active = ref(0)
async function beforeChange(value) {
  if (value === 3) {
    return false
  }
  if (value === 4) {
    throw new Error('Demo: rejected selection')
  }
  await new Promise((resolve) => setTimeout(resolve, value === 1 ? 1200 : 250))
  return true
}
</script>
<template>
  <p>
    Start the slow request first (1.2 seconds), then click Fast (0.25 seconds). Only Fast is selected. Rejections and
    errors preserve the selection. Click the active tab to cancel a pending change.
  </p>
  <mp-tab-bar v-model="active" :before-change="beforeChange">
    <mp-tab-bar-item label="Home" />
    <mp-tab-bar-item label="Slow" />
    <mp-tab-bar-item label="Fast" />
    <mp-tab-bar-item label="Reject" />
    <mp-tab-bar-item label="Exception" />
  </mp-tab-bar>
  <p aria-live="polite">Current selection: {{ active }}</p>
</template>
