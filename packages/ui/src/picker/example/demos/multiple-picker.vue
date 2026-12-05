<script setup>
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const columns = ref([
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
])

function handleChange(values, indexes) {
  Message(`选中值：${values.toString()}，索引：${indexes.toString()}`)
}
</script>

<template>
  <mp-picker :columns="columns" @change="handleChange" />
</template>
