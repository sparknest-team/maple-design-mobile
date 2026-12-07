<script setup lang="ts">
import { reactive } from 'vue'
import type { TableColumnData } from '@maple-design/ui-vue/table'

const columns: TableColumnData[] = [
  { title: 'Name', dataIndex: 'name', sortable: { sortDirections: ['ascend', 'descend'] } },
  { title: 'Salary', dataIndex: 'salary', align: 'right', sortable: { sortDirections: ['ascend', 'descend'] } },
  { title: 'Address', dataIndex: 'address', minWidth: 160 },
]
const data = reactive([
  {
    key: '1',
    name: 'Jane Doe',
    salary: 23000,
    address: '32 Park Road, London',
    email: 'jane.doe@example.com',
  },
  {
    key: '2',
    name: 'Alisa Ross',
    salary: 25000,
    address: '35 Park Road, London',
    email: 'alisa.ross@example.com',
  },
  {
    key: '3',
    name: 'Kevin Sandra',
    salary: 22000,
    address: '31 Park Road, London',
    email: 'kevin.sandra@example.com',
  },
  {
    key: '4',
    name: 'Ed Hellen',
    salary: 17000,
    address: '42 Park Road, London',
    email: 'ed.hellen@example.com',
  },
  {
    key: '5',
    name: 'William Smith',
    salary: 27000,
    address: '62 Park Road, London',
    email: 'william.smith@example.com',
  },
])
</script>

<template>
  <mp-table :columns="columns" :data="data" :pagination="{ defaultPageSize: 2 }" />
</template>
