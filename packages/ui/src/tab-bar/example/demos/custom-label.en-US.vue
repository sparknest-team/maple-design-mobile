<script setup>
import { ref } from 'vue'

const tabs = [
  { name: 'home', label: 'Home' },
  { name: 'favorites', label: 'Favorite' },
  { name: 'profile', label: 'Profile' },
]

const active = ref('home')
</script>
<template>
  <p>Selected labels are bold. Click a label to see the change.</p>
  <mp-tab-bar v-model="active">
    <mp-tab-bar-item v-for="tab in tabs" :key="tab.name" :name="tab.name">
      <template #default="{ active: selected }">
        <span :style="{ fontWeight: selected ? 700 : 400 }">{{ tab.label }}</span>
      </template>
    </mp-tab-bar-item>
  </mp-tab-bar>
</template>
