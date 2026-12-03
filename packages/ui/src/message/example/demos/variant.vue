<script setup lang="ts">
import { Message } from '@maple-design/ui-vue'

const variants = ['default', 'standard', 'text', 'outline', 'tonal'] as const
</script>

<template>
  <mp-space wrap>
    <mp-button
      v-for="variant in variants"
      :key="variant"
      @click="Message.success({ variant, content: '修改已保存' })"
      >{{ variant }}</mp-button
    >
  </mp-space>
</template>
