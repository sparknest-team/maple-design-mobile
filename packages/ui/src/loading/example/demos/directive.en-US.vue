<script setup>
import { ref } from 'vue'

const loading = ref(false)
const simpleDirectiveLoading = ref(false)
const configuredDirectiveLoading = ref(false)
</script>

<template>
  <mp-space direction="column">
    <h4 class="loading-demo__title">Basic usage</h4>
    <mp-switch v-model="simpleDirectiveLoading" edit-mode="direct" />
    <mp-card
      v-mp-loading="simpleDirectiveLoading"
      title="Introduction"
      description="v-mp-loading renders in the current container Loading mask without changing the content structure."
    />

    <h4 class="loading-demo__title">Advanced configuration</h4>
    <mp-switch v-model="configuredDirectiveLoading" edit-mode="direct" />
    <mp-card
      v-mp-loading="{
        loading: configuredDirectiveLoading,
        tip: 'Loading...',
        color: 'var(--mp-sys-color-action-primary)',
        background: 'color-mix(in srgb, var(--mp-sys-color-surface-default) 72%, transparent)',
      }"
      title="Introduction"
      description="v-mp-loading renders in the current container Loading mask without changing the content structure."
    />
  </mp-space>
</template>

<style>
.loading-demo .mp-space {
  padding: 8px 0;
}

.loading-demo__title {
  margin: 12px 0 4px;
  font-size: 14px;
}
</style>
