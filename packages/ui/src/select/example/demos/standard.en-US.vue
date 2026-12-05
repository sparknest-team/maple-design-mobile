<script setup>
import { ref } from 'vue'

const value = ref()
</script>
<template>
  <mp-form-item layout="vertical" hide-label>
    <mp-select v-model="value" variant="standard" placeholder="Select an option" aria-label="Basic single selection">
      <mp-option label="Eat" />
      <mp-option label="Sleep" />
    </mp-select>
  </mp-form-item>
</template>
