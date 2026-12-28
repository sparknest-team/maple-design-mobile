<script setup lang="ts">
import { ref } from 'vue'

const theme = ref<'light' | 'dark'>('dark')
</script>
<template>
  <div>
    <mp-button @click="theme = theme === 'dark' ? 'light' : 'dark'">Toggle local theme</mp-button>
    <mp-theme-provider :theme="theme" class="theme-region">
      <p>Outer: {{ theme }}</p>
      <mp-button status="primary">Themed button</mp-button>
      <mp-form-item layout="vertical" hide-label>
        <mp-select :options="[{ label: 'Body popup inherits theme', value: 1 }]" placeholder="Open popup" />
      </mp-form-item>
      <mp-theme-provider theme="light" class="theme-region">
        <p>Nested light</p>
        <mp-button variant="outline">Light button</mp-button>
      </mp-theme-provider>
    </mp-theme-provider>
    <p>Outside is unchanged</p>
  </div>
</template>
<style scoped>
.theme-region {
  margin-top: 16px;
  padding: 16px;
  color: var(--mp-sys-color-content-primary);
  background: var(--mp-sys-color-surface-default);
  border: 1px solid var(--mp-sys-color-border-default);
}
</style>
