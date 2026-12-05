<script setup>
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const columns = ref([
  [
    { text: 'A', value: 1 },
    { text: 'B', value: 2 },
    { text: 'C', value: 3 },
    { text: 'D', value: 4 },
  ],
  [
    { text: 'A', value: 1 },
    { text: 'B', value: 2 },
    { text: 'C', value: 3 },
    { text: 'D', value: 4 },
  ],
  [
    { text: 'A', value: 1 },
    { text: 'B', value: 2 },
    { text: 'C', value: 3 },
    { text: 'D', value: 4 },
  ],
])

function handleChange(values, indexes) {
  Message(`选中值：${values.toString()}，索引：${indexes.toString()}`)
}
</script>

<template>
  <mp-picker :columns="columns" @change="handleChange" />
</template>
