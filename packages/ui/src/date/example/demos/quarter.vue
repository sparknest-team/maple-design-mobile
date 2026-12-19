<script setup>
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <mp-date v-model="value" type="quarter" placeholder="选择季度" clearable />
</template>
