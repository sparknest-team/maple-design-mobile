<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[]>(['dev'])
const selectedSlot = ref(false)
const triggerSlot = ref(false)
const clears = ref(0)
const options = [
  { value: 'dev', label: 'Engineering' },
  { value: 'design', label: 'Design' },
  { value: 'ops', label: 'Operations', disabled: true },
]
function onClear(clear: (event: MouseEvent) => void, event: MouseEvent) {
  clears.value++
  clear(event)
}
</script>
<template>
  <mp-space direction="column">
    <mp-space>
      <mp-checkbox v-model="selectedSlot">Custom selection display</mp-checkbox>
      <mp-checkbox v-model="triggerSlot">Custom trigger</mp-checkbox>
    </mp-space>
    <mp-select
      v-model="value"
      :options="options"
      multiple
      filterable
      clearable
      placeholder="Complex slot example"
      :style="{ width: '320px' }"
    >
      <template #prefix><mp-tag>Prefix</mp-tag></template>
      <template #suffix><mp-tag>Suffix</mp-tag></template>
      <template #header><mp-tag>Menu header</mp-tag></template>
      <template #footer><mp-tag>Menu footer</mp-tag></template>
      <template #option="{ data }"
        ><mp-tag>Item: {{ data.label }}</mp-tag></template
      >
      <template #label="{ data }"
        ><mp-tag>Selected: {{ data.label }}</mp-tag></template
      >
      <template #clear-icon="{ clear }"
        ><mp-button size="xs" @mousedown.prevent @click.stop="onClear(clear, $event)"
          >Clear via slot</mp-button
        ></template
      >
      <template #arrow-icon><mp-tag>Expand</mp-tag></template>
      <template #search-icon><mp-tag>Search</mp-tag></template>
      <template #loading-icon><mp-tag>Load</mp-tag></template>
      <template #empty><mp-tag>No matching options</mp-tag></template>
      <template #read="{ text }"
        ><mp-tag>Read: {{ text }}</mp-tag></template
      >
      <template v-if="selectedSlot" #selected
        ><mp-tag>Selected region: {{ value.join(' / ') }}</mp-tag></template
      >
      <template v-if="triggerSlot" #trigger><mp-button>Open picker via slot</mp-button></template>
    </mp-select>
    <p role="status">Current value: {{ JSON.stringify(value) }}; Clear via slot: {{ clears }}</p>
  </mp-space>
</template>
