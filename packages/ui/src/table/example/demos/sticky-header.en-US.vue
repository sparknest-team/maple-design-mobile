<template>
  <p style="margin-bottom: 8px; font-size: 13px">
    <code>sticky-header</code> pins the header to the page or outer scroll container. Pass a pixel offset to clear a
    fixed top bar, such as <code>:sticky-header="60"</code> → <code>top: 60px</code>. Scroll the page to preview.
  </p>
  <mp-table :columns="columns" :data="data" :sticky-header="60" :pagination="false" />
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
  Array.from({ length: 24 }, (_, index) => ({
    key: String(index + 1),
    name: `User ${index + 1}`,
    salary: 17000 + index * 500,
    address: `${30 + (index % 20)} Park Road, London`,
    email: `user.${index + 1}@example.com`,
  })),
)
</script>
