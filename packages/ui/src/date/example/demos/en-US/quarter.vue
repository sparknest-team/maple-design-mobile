<script setup>
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <mp-date v-model="value" type="quarter" placeholder="Select quarter" clearable />
</template>
