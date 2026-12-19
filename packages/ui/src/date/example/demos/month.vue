<script setup>
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <mp-date v-model="value" type="month" placeholder="选择月份" clearable />
</template>
