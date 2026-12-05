<script setup lang="ts">
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const open = ref(false)
</script>

<template>
  <mp-button status="primary" block @click="open = true">Click the overlay</mp-button>
  <mp-overlay v-model:open="open" @click="Message.success('Overlay clicked')" />
</template>
