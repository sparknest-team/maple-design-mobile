<script setup>
import { reactive, ref } from 'vue'

const range = ref([])
</script>

<template>
  <mp-space direction="column" size="lg">
    <mp-time-range v-model="range" format="HH:mm" placeholder="Select a time range" clearable />
  </mp-space>
</template>
