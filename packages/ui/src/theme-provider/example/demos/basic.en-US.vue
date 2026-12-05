<script setup lang="ts">
import { ref } from 'vue'

const active = ref(true)
</script>

<template>
  <div>
    <mp-button variant="outline" @click="active = !active">Toggle local variables</mp-button>
    <mp-theme-provider tag="section" :style-vars="active ? { '--mp-demo-color': 'teal' } : null">
      <p style="color: var(--mp-demo-color, currentColor)">Local color</p>
      <mp-theme-provider :style-vars="{ '--mp-demo-color': 'coral' }">
        <p style="color: var(--mp-demo-color)">Nested override</p>
      </mp-theme-provider>
    </mp-theme-provider>
    <p>Outside remains unchanged</p>
  </div>
</template>
