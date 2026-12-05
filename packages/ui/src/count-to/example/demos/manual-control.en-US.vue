<script setup>
import { ref } from 'vue'

const countToRef = ref()
</script>

<template>
  <mp-count-to ref="countToRef" :to="123456" :auto-start="false" />
  <mp-row justify="space-between" align="center" style="margin-top: 10px">
    <mp-button status="primary" @click="countToRef.start()">Start</mp-button>
    <mp-button @click="countToRef.pause()">Pause</mp-button>
    <mp-button @click="countToRef.reset()">Reset</mp-button>
  </mp-row>
</template>
