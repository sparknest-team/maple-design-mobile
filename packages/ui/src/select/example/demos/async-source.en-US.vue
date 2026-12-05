<script setup lang="ts">
import { ref } from 'vue'
import { useAsyncData } from '@maple-design/use-vue'

const value = ref('mengshuai')
// A shared business function can be imported and reused in other fields.
const loadPeople = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return [
    { value: 'mengshuai', label: 'Shuai Meng' },
    { value: 'wujiaming', label: 'Jiaming Wu' },
  ]
}
const {
  data: options,
  loading,
  error,
  refresh,
} = useAsyncData(loadPeople, {
  initialData: [] as { value: string; label: string }[],
})
</script>
<template>
  <mp-space direction="column">
    <mp-select v-model="value" :options="options" :loading="loading" filterable />
    <p v-if="error" role="alert">Could not load. Try again.</p>
    <mp-button @click="refresh()">Reload</mp-button>
  </mp-space>
</template>
