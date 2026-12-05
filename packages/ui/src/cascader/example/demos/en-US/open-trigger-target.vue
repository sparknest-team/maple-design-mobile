<template>
  <mp-space direction="column">
    <mp-radio-group
      v-model="target"
      :options="[
        { label: 'Whole field', value: 'field' },
        { label: 'Icon only', value: 'icon' },
      ]"
    />
    <label><mp-switch v-model="editable" /> Enable search</label>
    <mp-cascader
      v-model="value"
      edit-mode="direct"
      :open-trigger-target="target"
      :filterable="editable"
      :options="[
        { value: 'a', label: 'Alpha' },
        { value: 'b', label: 'Beta' },
      ]"
    />
    <p>Select and copy the text, then use the icon to open the menu.</p>
  </mp-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const target = ref<'field' | 'icon'>('icon')
const editable = ref(true)
const value = ref('a')
</script>
