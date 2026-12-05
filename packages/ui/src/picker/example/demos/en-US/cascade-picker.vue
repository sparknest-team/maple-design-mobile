<script setup>
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const regions = ref([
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

function handleChange(values, indexes) {
  Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`)
}
</script>

<template>
  <mp-picker :columns="regions" cascade @change="handleChange" />
</template>
