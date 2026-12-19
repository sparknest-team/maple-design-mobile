<script setup>
import { ref } from 'vue'

const range = ref([])
</script>

<template>
  <mp-date-range v-model="range" type="month" placeholder="Select month range" clearable />
</template>
