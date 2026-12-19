<script setup>
import { ref } from 'vue'

const range = ref([])
</script>

<template>
  <mp-date-range v-model="range" type="week" placeholder="Select week range" clearable />
</template>
