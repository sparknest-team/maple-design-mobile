<script setup lang="ts">
import { ref } from 'vue'

const busy = ref(true)
const value = ref('beijing')
const selected = ref(['beijing'])
const options = [
  { label: 'Beijing', value: 'beijing' },
  { label: 'Shanghai', value: 'shanghai' },
  { label: 'Guangzhou', value: 'guangzhou' },
]
</script>
<template>
  <mp-space direction="column" :size="16" style="width: 100%">
    <mp-form layout="vertical">
      <mp-form-item label="Loading"><mp-switch v-model="busy" /></mp-form-item>
      <mp-form-item label="Default"
        ><mp-select v-model="value" :loading="busy" :options="options" edit-mode="direct" loading-mode="default"
      /></mp-form-item>
      <mp-form-item label="Line"
        ><mp-select v-model="value" :loading="busy" :options="options" edit-mode="direct" loading-mode="line"
      /></mp-form-item>
      <mp-form-item label="Multiple actions"
        ><mp-select
          v-model="selected"
          :loading="busy"
          :options="options"
          multiple
          clearable
          filterable
          edit-mode="direct"
      /></mp-form-item>
    </mp-form>
    <p>Loading pauses selection, clearing and removal while search remains editable.</p>
  </mp-space>
</template>
