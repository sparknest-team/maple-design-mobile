<script setup lang="ts">
import { ref } from 'vue'
import type { DialogBeforeClose } from '@maple-design/ui-vue'

const open = ref(false)
const mode = ref('promise')
const allowed = ref(false)
const status = ref('')
const check: DialogBeforeClose = (payload, done, { signal }) => {
  status.value = `Waiting: ${payload.action}`
  if (mode.value === 'done') {
    setTimeout(() => {
      status.value = allowed.value ? 'Allowed' : 'Rejected'
      done(!signal.aborted && allowed.value)
    }, 500)
    return
  }
  return new Promise<boolean>((resolve) =>
    setTimeout(() => {
      status.value = allowed.value ? 'Allowed' : 'Rejected'
      resolve(!signal.aborted && allowed.value)
    }, 500),
  )
}
</script>
<template>
  <mp-space direction="column" align="stretch">
    <mp-switch v-model="allowed" />
    <mp-form-item layout="vertical" size="sm" label="mode">
      <mp-radio-group
        v-model="mode"
        aria-label="mode"
        :options="[
          { value: 'promise', label: 'Promise' },
          { value: 'done', label: 'done callback' },
        ]"
        variant="enclosed"
        size="sm"
      />
    </mp-form-item>
    <mp-button @click="open = true">Open</mp-button>
    <mp-dialog v-model:open="open" :before-close="check" @guard-error="status = 'Error'">
      <template #default
        ><mp-button v-if="false" @click="open = true">Confirm action</mp-button
        ><span v-else>Close with beforeClose</span></template
      >
    </mp-dialog>
    <p role="status">{{ status }}</p>
  </mp-space>
</template>
