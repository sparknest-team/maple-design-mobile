<script setup>
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const columns = ref([
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
])

const values = ref(['A', 'B', 'C'])

function handleChange(values, indexes) {
  Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`)
}
</script>

<template>
  <mp-space direction="column" size="lg">
    <mp-button status="primary" @click="values = ['A', 'B', 'C']">values: {{ values }} Reset</mp-button>
    <mp-picker v-model="values" :columns="columns" @change="handleChange" />
  </mp-space>
</template>
