<script setup>
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const regions = ref([
  {
    text: '四川省',
    children: [
      {
        text: '成都市',
        children: [
          {
            text: '温江区',
          },
          {
            text: '青羊区',
          },
        ],
      },
    ],
  },
  {
    text: '江苏省',
    children: [
      {
        text: '无锡市',
        children: [
          {
            text: '新吴区',
          },
          {
            text: '滨湖区',
          },
        ],
      },
    ],
  },
])

function handleChange(values, indexes) {
  Message(`选中值：${values.toString()}，索引：${indexes.toString()}`)
}
</script>

<template>
  <mp-picker :columns="regions" cascade @change="handleChange" />
</template>
