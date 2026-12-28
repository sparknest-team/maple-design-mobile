<script setup lang="ts">
import { computed, ref } from 'vue'

const active = ref('edit')
const selectedLabel = ref('Edit')
const selectionOptions = computed(() => [
  { label: 'Edit', value: 'edit' },
  { label: 'Copy', value: 'copy' },
  { label: 'Remove', value: 'delete' },
])
const handleSelect = (_value: unknown, option: { label?: unknown }) => {
  selectedLabel.value = String(option.label ?? '')
}
</script>

<template>
  <mp-space direction="column">
    <mp-menu v-model="active" :options="selectionOptions" @select="handleSelect">
      <mp-button>{{ selectedLabel || 'Select an action' }}</mp-button>
    </mp-menu>
    <span>Current value: {{ active || '-' }}, Recently selected: {{ selectedLabel || '-' }}</span>
  </mp-space>
</template>

<style>
.menu-example-area {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 160px;
  background-color: var(--mp-sys-color-fill-subtle);
}

.menu-example-footer {
  padding: 8px 12px;
}
</style>
