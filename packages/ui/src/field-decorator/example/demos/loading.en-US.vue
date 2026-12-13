<script setup lang="ts">
import { ref } from 'vue'

const busy = ref(true)
const mode = ref<'default' | 'line'>('line')
const text = ref('Editable while loading')
</script>
<template>
  <mp-space direction="column" :size="16">
    <mp-space><mp-switch v-model="busy" />Loading</mp-space>
    <mp-radio-group
      v-model="mode"
      :options="['default', 'line']"
      variant="enclosed"
      aria-label="Field loading layout"
    />
    <mp-form layout="vertical">
      <mp-form-item label="Item"><mp-input v-model="text" :loading="busy" :loading-mode="mode" /></mp-form-item>
      <mp-form-item label="Multiline text"
        ><mp-textarea v-model="text" :loading="busy" :loading-mode="mode"
      /></mp-form-item>
      <mp-form-item label="Select"
        ><mp-select edit-mode="direct" :options="[{ label: 'Item', value: 'a' }]" :loading="busy" :loading-mode="mode"
      /></mp-form-item>
      <mp-form-item label="Date"><mp-date edit-mode="direct" :loading="busy" :loading-mode="mode" /></mp-form-item>
    </mp-form>
    <p>
      The loading state uses the same FieldDecorator controls appearance independently. To disable interaction, set
      disabled or readonly.
    </p>
  </mp-space>
</template>
