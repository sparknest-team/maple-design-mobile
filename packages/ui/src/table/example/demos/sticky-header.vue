<template>
  <p style="margin-bottom: 8px; font-size: 13px">
    <code>sticky-header</code> 相对页面/外层滚动容器吸顶。传数字可避开顶部导航栏，例如
    <code>:sticky-header="60"</code> → <code>top: 60px</code>。请滚动页面查看效果。
  </p>
  <mp-table :columns="columns" :data="data" :sticky-header="60" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { TableColumnData } from '../../types'

const columns: TableColumnData[] = [
  {
    title: '姓名',
    dataIndex: 'name',
    fixed: 'left',
    width: 120,
  },
  {
    title: '薪资',
    dataIndex: 'salary',
    minWidth: 120,
  },
  {
    title: '地址',
    dataIndex: 'address',
    minWidth: 200,
  },
  {
    title: '邮箱',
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
