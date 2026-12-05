<script setup>
import { ref } from 'vue'

const active = ref('home')
const tabs = ref([
  { name: 'home', label: 'Home' },
  { name: 'favorites', label: 'Favorite' },
  { name: 'profile', label: 'Profile' },
])
</script>

<template>
  <p>Use a stable key and name.Select a label and reverse the order. The same item remains selected.</p>
  <mp-button @click="tabs.reverse()">Reverse cards</mp-button>
  <mp-tab-bar v-model="active">
    <mp-tab-bar-item v-for="tab in tabs" :key="tab.name" :name="tab.name" :label="tab.label" />
  </mp-tab-bar>
  <p aria-live="polite">Current selection: {{ tabs.find((tab) => tab.name === active)?.label }}</p>
</template>
