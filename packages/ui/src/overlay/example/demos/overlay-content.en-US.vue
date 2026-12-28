<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <mp-button status="primary" block @click="open = true">Embedded content</mp-button>
  <mp-overlay v-model:open="open">
    <div class="overlay-content">Click the backdrop or press Escape Close</div>
  </mp-overlay>
</template>

<style lang="less" scoped>
.overlay-content {
  padding: 24px;
  width: 312px;
  background: var(--mp-sys-color-fill-default);
  border-radius: 28px;
}
</style>
