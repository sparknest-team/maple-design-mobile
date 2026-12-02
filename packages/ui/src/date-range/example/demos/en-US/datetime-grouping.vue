<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('endpoint')
const range = ref(['2026-12-02 09:00:00', '2026-12-05 18:00:00'])
</script>

<template>
  <mp-space direction="column">
    <mp-space>
      <mp-button :aria-pressed="grouping === 'endpoint'" @click="grouping = 'endpoint'">By endpoint</mp-button>
      <mp-button :aria-pressed="grouping === 'part'" @click="grouping = 'part'">By date and time</mp-button>
    </mp-space>
    <mp-date-range v-model="range" show-time :range-grouping="grouping" />
  </mp-space>
</template>
