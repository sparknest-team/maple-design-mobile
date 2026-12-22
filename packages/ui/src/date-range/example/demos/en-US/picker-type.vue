<script setup>
import { ref } from 'vue'

const yearRange = ref(['2020', '2024'])
const monthRange = ref(['2024-01', '2024-06'])
</script>

<template>
  <mp-date-range-picker v-model="yearRange" range-grouping="endpoint" interactive-mode="picker" type="year" />
  <mp-date-range-picker v-model="monthRange" range-grouping="endpoint" interactive-mode="picker" type="month" />
</template>
