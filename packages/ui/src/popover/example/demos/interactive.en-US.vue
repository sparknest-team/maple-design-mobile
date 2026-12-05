<script setup>
import { ref } from 'vue'

const open = ref(false)
const draft = ref('')
</script>

<template>
  <mp-popover v-model:open="open" title="Quick note">
    <mp-button status="primary">Edit notes</mp-button>
    <template #content>
      <mp-space direction="column">
        <mp-input v-model="draft" placeholder="Reopen to see the retained draft." />
        <mp-button status="primary" block @click="open = false">Done</mp-button>
      </mp-space>
    </template>
  </mp-popover>
</template>
