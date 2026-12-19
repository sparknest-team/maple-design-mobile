<script setup>
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <mp-date v-model="value" type="month" placeholder="Select month" clearable />
</template>
