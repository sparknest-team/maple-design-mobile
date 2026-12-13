<template>
  <p style="margin-bottom: 8px; font-size: 13px">
    <code>sticky-pagination</code>
    相对<strong>页面/外层滚动容器</strong>吸底，适合长列表翻页时分页条常驻视口底部；传数字可指定距底部偏移（px）。
  </p>
  <mp-table :columns="columns" :data="data" sticky-pagination :pagination="{ pageSize: 20 }" />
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
  Array.from({ length: 80 }, (_, index) => ({
    key: String(index + 1),
    name: `User ${index + 1}`,
    salary: 17000 + index * 500,
    address: `${30 + (index % 20)} Park Road, London`,
    email: `user.${index + 1}@example.com`,
  })),
)
</script>
