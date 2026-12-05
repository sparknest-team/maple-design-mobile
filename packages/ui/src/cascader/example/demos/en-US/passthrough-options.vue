<script setup lang="ts">
import { ref } from 'vue'
import type { CascaderTriggerOptions } from '@maple-design/ui-vue'

const open = ref(false)
const triggerOptions: CascaderTriggerOptions = { placement: 'top-start', popupOffset: 8, popupContainer: false }
const options = [{ value: 'fruit', label: 'Fruit', children: [{ value: 'apple', label: 'Apple' }] }]
</script>
<template>
  <mp-space direction="column" fill>
    <mp-button @click="open = !open">{{ open ? 'Close panel' : 'Open panel' }}</mp-button>
    <mp-cascader
      v-model:open="open"
      edit-mode="direct"
      :options="options"
      :trigger-props="triggerOptions"
      aria-label="Popup placement"
    />
    <p role="status">Open: {{ open }}. The popup opens above the field with an offset.</p>
  </mp-space>
</template>
