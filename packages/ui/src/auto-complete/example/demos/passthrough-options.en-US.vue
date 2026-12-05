<script setup lang="ts">
import { ref } from 'vue'
import type { AutoCompleteTriggerOptions } from '@maple-design/ui-vue'

const disabled = ref(false)
const triggerOptions: AutoCompleteTriggerOptions = { placement: 'top-start', popupOffset: 8, popupContainer: false }
const options = [
  { value: 'USER_A', label: 'Apple' },
  { value: 'USER_B', label: 'Banana' },
]
</script>
<template>
  <mp-space direction="column" fill>
    <mp-button @click="disabled = !disabled">{{ disabled ? 'Enable input' : 'Disable input' }}</mp-button>
    <mp-auto-complete
      edit-mode="direct"
      :disabled="disabled"
      :should-open="() => true"
      :options="options"
      :trigger-props="triggerOptions"
      aria-label="Popup placement"
    />
    <p role="status">Top level disabled: {{ disabled }}; Focus the input to see suggestions open upwards.</p>
  </mp-space>
</template>
