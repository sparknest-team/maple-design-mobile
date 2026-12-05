<script setup>
import { ref } from 'vue'

const outlineValue9 = ref([])
const outlineValue10 = ref([])
</script>

<template>
  <mp-space direction="column" :size="16">
    <mp-select v-model="outlineValue9" variant="outline" placeholder="Multiple selection" multiple>
      <mp-option label="Eat" />
      <mp-option label="Sleep" />
      <mp-option label="Game" />
      <mp-option label="Write code" />
    </mp-select>
    <mp-select v-model="outlineValue10" variant="outline" placeholder="Tag-style multiple selection" show-tags multiple>
      <mp-option label="Eat" />
      <mp-option label="Sleep" />
      <mp-option label="Game" />
      <mp-option label="Write code" />
    </mp-select>
  </mp-space>
</template>
