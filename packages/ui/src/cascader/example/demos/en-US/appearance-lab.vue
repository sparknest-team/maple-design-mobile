<script setup>
import { ref } from 'vue'

const variant = ref('filled')
const options = [{ label: 'Region', value: 'region' }]
</script>

<template>
  <mp-space direction="column">
    <mp-select v-model="variant" aria-label="Field style" :options="['filled', 'outline', 'standard']" />
    <mp-cascader :variant="variant" :options="options" placeholder="Region" />
  </mp-space>
</template>
