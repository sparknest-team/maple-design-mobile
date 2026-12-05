<script setup lang="ts">
import { computed, ref } from 'vue'

const color = ref('#6750a4')
const styleVars = computed(() => ({
  '--mp-button-primary-color': color.value,
  '--mp-button-primary-foreground-color': '#ffffff',
  '--mp-button-border-radius': '16px',
}))
</script>

<template>
  <section class="local-theme-demo" aria-label="Local theme override">
    <mp-radio-group v-model="color" orientation="horizontal">
      <mp-radio value="#6750a4">Purple</mp-radio>
      <mp-radio value="#006b5f">Teal</mp-radio>
      <mp-radio value="#2456a6">Blue</mp-radio>
    </mp-radio-group>
    <div class="local-theme-demo__compare">
      <div>
        <p>Page theme</p>
        <mp-button status="primary" variant="default">Default</mp-button>
      </div>
      <mp-theme-provider :style-vars="styleVars">
        <p>Local override</p>
        <mp-button status="primary" variant="default">Custom</mp-button>
      </mp-theme-provider>
    </div>
  </section>
</template>

<style scoped>
.local-theme-demo__compare {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr));
  gap: 16px;
  margin-top: 16px;
}
</style>
