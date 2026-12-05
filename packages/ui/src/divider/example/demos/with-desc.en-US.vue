<script setup>
import { ref } from 'vue'

const rtl = ref(false)
</script>

<template>
  <div>
    <mp-checkbox v-model="rtl">RTL</mp-checkbox>
    <div :dir="rtl ? 'rtl' : 'ltr'">
      <mp-divider text-align="start" description="Start" />
      <mp-divider description="Center" />
      <mp-divider text-align="end" description="End" />
    </div>
  </div>
</template>
