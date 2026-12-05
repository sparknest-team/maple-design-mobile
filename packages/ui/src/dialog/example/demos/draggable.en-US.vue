<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const draggable = ref(true)
const fullscreen = ref(false)
function keyboard(event: KeyboardEvent) {
  if (event.key.toLowerCase() === 'd') {
    event.preventDefault()
    draggable.value = !draggable.value
  } else if (event.key.toLowerCase() === 'f') {
    event.preventDefault()
    fullscreen.value = !fullscreen.value
  }
}
</script>
<template>
  <mp-button @click="open = true">Open drag example</mp-button>
  <mp-dialog
    v-model:open="open"
    :draggable="draggable"
    :fullscreen="fullscreen"
    title="Drag title"
    @keydown="keyboard"
    @confirm="open = false"
    @cancel="open = false"
  >
    <p>
      While dragging the title, press D Toggle dragging. Press F toggles full screen. Reopen after closing. Drag the
      title, press D to disable dragging or F for fullscreen, and reopen after closing.
    </p>
    <mp-space wrap>
      <mp-button @click="draggable = !draggable">{{ draggable ? 'Disable drag' : 'Enable drag' }}</mp-button>
      <mp-button @click="fullscreen = !fullscreen">{{ fullscreen ? 'Exit fullscreen' : 'Fullscreen' }}</mp-button>
    </mp-space>
    <p role="status">{{ draggable ? 'Drag enabled' : 'Drag stopped' }}</p>
  </mp-dialog>
</template>
