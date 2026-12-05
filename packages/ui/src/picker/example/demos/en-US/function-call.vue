<script setup>
import { ref } from 'vue'
import { Message, Picker } from '@maple-design/ui-vue'

const columns = ref([[{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }]])
const columns2 = ref([
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
  [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }, { text: 'E' }],
])
const columns3 = ref([
  {
    text: 'Sichuan',
    children: [
      {
        text: 'Chengdu',
        children: [
          {
            text: 'Wenjiang',
          },
          {
            text: 'Qingyang',
          },
        ],
      },
    ],
  },
  {
    text: 'Jiangsu',
    children: [
      {
        text: 'Wuxi',
        children: [
          {
            text: 'Xinwu',
          },
          {
            text: 'Binhu',
          },
        ],
      },
    ],
  },
])
const columns4 = ref([
  { text: 'Sichuan', children: [{ text: 'Chengdu', children: [{ text: 'Wenjiang' }, { text: 'Qingyang' }] }] },
  { text: 'Jiangsu', children: [{ text: 'Wuxi', children: [{ text: 'Binhu' }, { text: 'Xinwu' }] }] },
])
const columns5 = ref([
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
const values = ref(['A', 'B', 'C'])
async function picker() {
  await Picker({
    columns: columns.value,
    onChange(values, indexes) {
      Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`)
    },
  })
}
async function picker2() {
  await Picker({
    columns: columns2.value,
    onChange(values, indexes) {
      Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`)
    },
  })
}
async function picker3() {
  await Picker({
    cascade: true,
    columns: columns3.value,
    onChange(values, indexes) {
      Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`)
    },
  })
}
async function picker4() {
  await Picker({
    columns: columns4.value,
    cascade: true,
    onChange(values, indexes) {
      Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`)
    },
  })
}
async function picker5() {
  await Picker({
    columns: columns5.value,
    onChange(values, indexes) {
      Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`)
    },
  })
}
async function picker6() {
  await Picker({
    columns: columns4,
    cascade: true,
    columnsCount: 2,
    onChange(values, indexes) {
      Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`)
    },
  })
}
</script>

<template>
  <mp-space direction="column" :size="['3vmin', '4vmin']">
    <mp-button status="primary" block @click="picker">Single column</mp-button>
    <mp-button status="primary" block @click="picker2">Multiple columns</mp-button>
    <mp-button status="primary" block @click="picker3">Cascading columns</mp-button>
    <mp-button status="primary" block @click="picker4">Select a region</mp-button>
    <mp-button status="primary" block @click="picker6">Visible columns</mp-button>
    <mp-button status="primary" block @click="picker5">Labels and values</mp-button>
  </mp-space>
</template>
