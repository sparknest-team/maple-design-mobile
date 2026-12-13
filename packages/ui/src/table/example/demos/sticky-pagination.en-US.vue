<template>
  <p style="margin-bottom: 8px; font-size: 13px">
    <code>sticky-pagination</code> pins the pagination bar to the bottom of the page or outer scroll container so paging
    controls stay reachable on long tables. Pass a number for a bottom pixel offset.
  </p>
  <mp-table :columns="columns" :data="data" sticky-pagination :pagination="{ pageSize: 20 }" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { TableColumnData } from '../../types'

const columns: TableColumnData[] = [
  {
    title: 'Name',
    dataIndex: 'name',
    fixed: 'left',
    width: 120,
  },
  {
    title: 'Salary',
    dataIndex: 'salary',
    minWidth: 120,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    minWidth: 200,
  },
  {
    title: 'Email',
    dataIndex: 'email',
    minWidth: 180,
  },
]

const data = reactive(
  Array.from({ length: 80 }, (_, index) => ({
    key: String(index + 1),
    name: `User ${index + 1}`,
    salary: 17000 + index * 500,
    address: `${30 + (index % 20)} Park Road, London`,
    email: `user.${index + 1}@example.com`,
  })),
)
</script>
