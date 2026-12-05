<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const topDivider = ref(false)
const bottomDivider = ref(false)
</script>

<template>
  <mp-button @click="open = true">Dividers</mp-button>
  <mp-dialog v-model:open="open" title="Dividers" :top-divider="topDivider" :bottom-divider="bottomDivider">
    <mp-space direction="column">
      <mp-checkbox v-model="topDivider">top-divider</mp-checkbox>
      <mp-checkbox v-model="bottomDivider">bottom-divider</mp-checkbox>
      <p>Dividers are off by default and can be enabled independently.</p>
    </mp-space>
  </mp-dialog>
</template>
