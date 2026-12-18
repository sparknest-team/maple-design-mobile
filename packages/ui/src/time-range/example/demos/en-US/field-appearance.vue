<script setup>
import { ref } from 'vue'

const value = ref(['09:00', '18:00'])
const hint = ref(false)
const error = ref(false)
</script>

<template>
  <mp-space direction="column" :size="12" style="width: 100%">
    <mp-checkbox v-model="hint">Floating hint</mp-checkbox>
    <mp-checkbox v-model="error">Explicit error state</mp-checkbox>
    <mp-time-range
      v-model="value"
      format="HH:mm"
      variant="outline"
      :placeholder="['Start time', 'End time']"
      :hint="hint"
      :status="error ? 'danger' : undefined"
      separator=" → "
    />
    <span>{{ value }}</span>
  </mp-space>
</template>
