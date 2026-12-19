<script setup>
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <mp-date v-model="value" type="week" placeholder="选择周" clearable />
</template>
