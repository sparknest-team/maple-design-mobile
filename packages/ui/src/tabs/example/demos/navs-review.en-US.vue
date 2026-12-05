<script setup lang="ts">
import { ref } from 'vue'

const editable = ref(true)
const addable = ref(true)
const autoSwitch = ref(true)
const active = ref('one')
const items = ref([
  { key: 'one', title: 'Label 1' },
  { key: 'two', title: 'Label 2' },
])
let next = 3
function add() {
  const key = String(next++)
  items.value.push({ key, title: 'Label ' + key })
}
function remove(key: string | number) {
  const index = items.value.findIndex((item) => item.key === key)
  items.value = items.value.filter((item) => item.key !== key)
  if (active.value === key) {
    active.value = items.value[Math.min(index, items.value.length - 1)]?.key ?? ''
  }
}
</script>
<template>
  <mp-space wrap>
    <mp-checkbox v-model="editable">Allow closing</mp-checkbox>
    <mp-checkbox v-model="addable">Show add action</mp-checkbox>
    <mp-checkbox v-model="autoSwitch">Switch automatically on add</mp-checkbox>
  </mp-space>
  <mp-tabs
    v-model="active"
    :editable="editable"
    :show-add-button="addable"
    :auto-switch="autoSwitch"
    @add="add"
    @delete="remove"
  >
    <mp-tabs-navs aria-label="Delivery review tag">
      <template #prefix><mp-tag>Dynamic tag</mp-tag></template>
      <mp-tab-nav v-for="item in items" :key="item.key" :name="item.key" :title="item.title" />
      <template #suffix
        ><mp-tag>Total {{ items.length }} items</mp-tag></template
      >
      <template #add-icon><mp-tag>＋</mp-tag></template>
    </mp-tabs-navs>
    <mp-tabs-items
      ><mp-tab-item v-for="item in items" :key="item.key" :name="item.key"
        >{{ item.title }} Content</mp-tab-item
      ></mp-tabs-items
    >
  </mp-tabs>
  <p role="status">Current label: {{ active }}; Quantity: {{ items.length }}</p>
</template>
