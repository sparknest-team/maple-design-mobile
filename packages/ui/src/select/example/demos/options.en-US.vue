<script setup>
import { computed, ref } from 'vue'

const outlineValue14 = ref()
const outlineValue15 = ref([])
const options = computed(() => [
  {
    label: 'Eat',
    value: 1,
  },
  {
    label: 'Sleep',
    value: 2,
  },
  {
    label: 'Game',
    value: 3,
    disabled: true,
  },
])
</script>

<template>
  <mp-space direction="column" :size="16">
    <mp-select v-model="outlineValue14" variant="outline" placeholder="Options API" :options="options" />
    <mp-select
      v-model="outlineValue15"
      variant="outline"
      placeholder="Options API (Multiple selection)"
      :options="options"
      multiple
    />
  </mp-space>
</template>
