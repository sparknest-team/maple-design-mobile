<script setup>
import { ref } from 'vue'

const range = ref([])
</script>

<template>
  <mp-date-range v-model="range" type="week" placeholder="选择周范围" clearable />
</template>
