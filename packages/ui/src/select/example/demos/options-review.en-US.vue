<script setup lang="ts">
import { ref, watch } from 'vue'

const multiple = ref(true)
const filterable = ref(true)
const disabled = ref(false)
const value = ref<string | string[] | undefined>([])
watch(multiple, (next) => {
  value.value = next ? [] : undefined
})
</script>
<template>
  <mp-space direction="column">
    <mp-space>
      <mp-checkbox v-model="multiple">Multiple selection</mp-checkbox>
      <mp-checkbox v-model="filterable">Allow search</mp-checkbox>
      <mp-checkbox v-model="disabled">Disable engineering option</mp-checkbox>
      <mp-button @click="value = multiple ? [] : undefined">Clear selection</mp-button>
    </mp-space>
    <mp-select
      v-model="value"
      :multiple="multiple"
      :filterable="filterable"
      clearable
      placeholder="Child component options"
      :style="{ width: '280px' }"
    >
      <mp-optgroup label="Engineering group">
        <template #label><mp-tag>Engineering group slot</mp-tag></template>
        <mp-option value="dev" label="Engineering" :disabled="disabled" :tag-props="{ size: 'sm' }" :index="0">
          <template #default="{ selected }"
            ><mp-tag>{{ selected ? 'Engineering selected' : 'Select Engineering' }}</mp-tag></template
          >
          <template #icon><mp-tag>Icon</mp-tag></template>
          <template #suffix><mp-tag>Suffix</mp-tag></template>
        </mp-option>
      </mp-optgroup>
    </mp-select>
    <p role="status">Current value: {{ JSON.stringify(value) }}</p>
  </mp-space>
</template>
