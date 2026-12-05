<script setup>
import { computed, ref } from 'vue'

const outlineValue16 = ref()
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
const keyOptions = computed(() => [
  {
    name: 'Eat',
    id: 1,
  },
  {
    name: 'Sleep',
    id: 2,
  },
  {
    name: 'Game',
    id: 3,
    disabled: true,
  },
])
</script>

<template>
  <mp-space direction="column" :size="16">
    <mp-select
      v-model="outlineValue16"
      variant="outline"
      placeholder="Custom fields"
      :options="keyOptions"
      :field-names="{ label: 'name', value: 'id' }"
    />
  </mp-space>
</template>
