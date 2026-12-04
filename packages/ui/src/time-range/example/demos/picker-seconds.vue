<script setup>
import { ref } from 'vue'

const range = ref(['09:00:00', '18:00:00'])
</script>

<template>
  <mp-time-range-picker v-model="range" format="HH:mm:ss" />
</template>
