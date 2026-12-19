<script setup>
import { ref } from 'vue'

const range = ref([])
</script>

<template>
  <mp-date-range v-model="range" type="year" placeholder="Select year range" clearable />
</template>
