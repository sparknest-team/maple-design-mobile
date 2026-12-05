<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <mp-button @click="open = true">Open popup</mp-button>
  <mp-popup v-model:open="open">
    <div style="padding: 24px">
      <p>Basic popup content.</p>
      <mp-button @click="open = false">Close</mp-button>
    </div>
  </mp-popup>
</template>
