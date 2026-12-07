<script setup lang="ts">
import { ref } from 'vue'

const tabs = ref([
  { key: '1', title: 'Label 1', content: 'Label 1 Content' },
  { key: '2', title: 'Label 2', content: 'Label 2 Content' },
  { key: '3', title: 'Fixed tag', content: 'This tag cannot be closed.' },
])
let count = 4

function add() {
  const key = String(count++)
  tabs.value.push({ key, title: `Label ${key}`, content: `Label ${key} Content` })
}

function remove(key: string | number) {
  tabs.value = tabs.value.filter((tab) => tab.key !== key)
}
</script>

<template>
  <mp-tabs variant="card" editable show-add-button auto-switch @add="add" @delete="remove">
    <mp-tabs-navs aria-label="Editable tag">
      <mp-tab-nav v-for="tab in tabs" :key="tab.key" :name="tab.key" :title="tab.title" :closable="tab.key !== '3'" />
    </mp-tabs-navs>
    <mp-tabs-items>
      <mp-tab-item v-for="tab in tabs" :key="tab.key" :name="tab.key">{{ tab.content }}</mp-tab-item>
    </mp-tabs-items>
  </mp-tabs>
</template>
