<script setup>
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <mp-date v-model="value" type="year" placeholder="选择年份" clearable />
</template>
