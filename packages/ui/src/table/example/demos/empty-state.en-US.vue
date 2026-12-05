<script setup lang="ts">
const columns = [
  { title: 'Name', dataIndex: 'name' },
  { title: 'Address', dataIndex: 'address' },
]
</script>
<template>
  <mp-table :columns="columns" :data="[]" :pagination="false">
    <template #empty>No records. Adjust your filters and try again.</template>
  </mp-table>
</template>
