<script setup>
import { ref } from 'vue'

const range = ref([])
</script>

<template>
  <mp-date-range v-model="range" type="month" placeholder="选择月份范围" clearable />
</template>
