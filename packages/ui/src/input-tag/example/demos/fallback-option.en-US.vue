<script setup lang="ts">
import { reactive, ref } from 'vue'

const urls = ref(['https://vuejs.org', 'https://github.com'])
const titles = reactive<Record<string, string>>({})
const fallbackOption = (value: string | number) => ({ value, label: titles[String(value)] ?? String(value) })

function loadTitles() {
  // Your app requests data and updates the mapping.
  titles['https://vuejs.org'] = 'Vue.js'
  titles['https://github.com'] = 'GitHub'
}
</script>

<template>
  <mp-space direction="column" style="width: 100%" :size="12">
    <mp-input-tag v-model="urls" :fallback-option="fallbackOption" />
    <mp-button @click="loadTitles">Load mock titles</mp-button>
    <pre>{{ JSON.stringify(urls, null, 2) }}</pre>
  </mp-space>
</template>
