<script setup lang="ts">
import { ref } from 'vue'

const busy = ref(true)
const value = ref('Editable while loading')
</script>
<template>
  <mp-space direction="column" :size="16" style="width: 100%">
    <mp-form layout="vertical">
      <mp-form-item label="Loading"><mp-switch v-model="busy" /></mp-form-item>
      <mp-form-item label="Default"
        ><mp-input v-model="value" :loading="busy" placeholder="Editable while loading" loading-mode="default"
      /></mp-form-item>
      <mp-form-item label="Line"
        ><mp-input v-model="value" :loading="busy" placeholder="Editable while loading" loading-mode="line"
      /></mp-form-item>
    </mp-form>
    <p>Loading keeps the input editable.</p>
  </mp-space>
</template>
