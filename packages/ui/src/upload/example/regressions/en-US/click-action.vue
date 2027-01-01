<script setup>
import { ref } from 'vue'

const files = ref([])
const allow = ref(false)
const beforeChoose = () => allow.value
</script>

<template>
  <div>
    <mp-checkbox v-model="allow">Allow this operation</mp-checkbox>
    <mp-upload v-model="files" :before-choose="beforeChoose"></mp-upload>
  </div>
</template>
