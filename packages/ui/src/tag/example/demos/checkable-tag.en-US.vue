<script setup>
import { ref } from 'vue'

const checked = ref(true)
</script>

<template>
  <mp-space wrap :size="['2.666vmin', '2.666vmin']">
    <mp-tag v-model="checked" checkable status="primary">Selectable tag</mp-tag>
    <mp-tag checkable :default-value="false" status="success">Selectable tag</mp-tag>
    <mp-tag checkable status="warning" variant="outline">Outline state</mp-tag>
    <mp-tag checkable status="success" loading>Loading</mp-tag>
  </mp-space>
</template>
