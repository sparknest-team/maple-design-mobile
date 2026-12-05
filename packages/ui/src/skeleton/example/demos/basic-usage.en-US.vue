<script setup>
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <mp-switch v-model="loading" />
  <mp-skeleton :loading="loading">Loaded data</mp-skeleton>
</template>
