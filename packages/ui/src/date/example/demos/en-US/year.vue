<script setup>
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <mp-date v-model="value" type="year" placeholder="Select year" clearable />
</template>
