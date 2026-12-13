<script setup lang="ts">
import { Message } from '@maple-design/ui-vue'
</script>
<template>
  <mp-button variant="text" shape="circle" aria-label="Confirm action" @click="Message.success('Click received')">
    <template #icon><m-icon-check-circle /></template>
  </mp-button>
</template>
