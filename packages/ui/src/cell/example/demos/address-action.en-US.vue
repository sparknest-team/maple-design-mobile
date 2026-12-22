<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const pinned = ref(false)
const spaceOnly = ref(false)

function handleKeydown(event: KeyboardEvent) {
  if (spaceOnly.value && event.key === 'Enter') {
    event.preventDefault()
  }
}
</script>

<template>
  <div>
    <mp-checkbox v-model="spaceOnly">Use Space for keyboard activation</mp-checkbox>
    <mp-cell
      title="Delivery address"
      description="North entrance"
      clickable
      ripple
      border
      :border-offset="16"
      action-aria-label="View delivery address"
      @keydown="handleKeydown"
      @click="open = !open"
    >
      <template #extra>
        <mp-button
          size="sm"
          :status="pinned ? 'primary' : 'default'"
          :variant="pinned ? 'tonal' : 'outline'"
          :aria-pressed="pinned"
          @keydown.stop
          @click.stop="pinned = !pinned"
        >
          Pin address
        </mp-button>
      </template>
    </mp-cell>
    <mp-cell title="Scheduled delivery" description="Weekdays, 9:00–18:00" />
    <p v-if="open">Use the north entrance for deliveries.</p>
  </div>
</template>
