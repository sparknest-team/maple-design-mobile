<script setup lang="ts">
import { ref } from 'vue'

const accepted = ref(true)
const open = ref(false)
const value = ref<string | number | null>(null)
const options = [
  { key: 0, label: 'Any' },
  { key: 'design', label: 'Design' },
  { key: 'disabled', label: 'Disabled item', disabled: true },
]
function updateOpen(next: boolean) {
  if (accepted.value) {
    open.value = next
  }
}
function updateValue(next: string | number | null) {
  if (accepted.value) {
    value.value = next
  }
}
</script>
<template>
  <mp-button @click="accepted = !accepted">{{
    accepted ? 'Updates are accepted. Click to block.' : 'Updates are blocked. Click to accept.'
  }}</mp-button>
  <mp-nav-menu>
    <mp-nav-menu-item
      :open="open"
      :model-value="value"
      :options="options"
      label="Controlled filtering"
      @update:open="updateOpen"
      @update:model-value="updateValue"
    />
    <mp-nav-menu-item label="Disable trigger" disabled :options="options" />
  </mp-nav-menu>
  <p>Selected: {{ value ?? 'Not selected' }}; Expand: {{ open }}</p>
</template>
