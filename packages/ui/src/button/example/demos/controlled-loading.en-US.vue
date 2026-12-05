<script setup lang="ts">
import { ref } from 'vue'

const saving = ref(false)
const failing = ref(false)
const message = ref('Click Save to start')
const delay = () => new Promise((resolve) => setTimeout(resolve, 800))
async function save() {
  if (saving.value) {
    return
  }
  saving.value = true
  try {
    await delay()
    message.value = 'Saved'
  } finally {
    saving.value = false
  }
}
async function recover() {
  if (failing.value) {
    return
  }
  failing.value = true
  try {
    await delay()
    throw new Error('Simulated failure')
  } catch (error) {
    message.value = (error as Error).message
  } finally {
    failing.value = false
  }
}
</script>
<template>
  <mp-space direction="column" :size="12">
    <p>
      click Supports async callback. Your application uses loading shows the loading state in finally Async click
      handlers own their loading state.
    </p>
    <mp-space wrap :size="12">
      <mp-button :loading="saving" @click="save">Save</mp-button>
      <mp-button :loading="failing" @click="recover">Failure recovery</mp-button>
    </mp-space>
    <p aria-live="polite">{{ message }}</p>
  </mp-space>
</template>
