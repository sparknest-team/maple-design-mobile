<script setup>
import { ref } from 'vue'

const showBadge = ref(0)
const pill = ref(false)
const badgeProps = {
  content: 66,
}
</script>

<template>
  <p>Red dot, 66 and 99+ outside the icon. Toggle the pill indicator to compare badge position.</p>
  <mp-switch v-model="pill" aria-label="Pill indicator" /> Pill indicator
  <mp-tab-bar v-model="showBadge" :variant="pill ? 'pill' : 'standard'">
    <mp-tab-bar-item label="Home">
      <template #icon
        ><mp-icon :size="22"><m-icon-home-fill /></mp-icon
      ></template>
    </mp-tab-bar-item>
    <mp-tab-bar-item label="Discover" badge>
      <template #icon
        ><mp-icon :size="22"><m-icon-search /></mp-icon
      ></template>
    </mp-tab-bar-item>
    <mp-tab-bar-item label="Favorite" :badge="badgeProps">
      <template #icon
        ><mp-icon :size="22"><m-icon-heart-fill /></mp-icon
      ></template>
    </mp-tab-bar-item>
    <mp-tab-bar-item label="Profile" :badge="{ content: 125, max: 99 }">
      <template #icon
        ><mp-icon :size="22"><m-icon-user-circle-fill /></mp-icon
      ></template>
    </mp-tab-bar-item>
  </mp-tab-bar>
</template>
