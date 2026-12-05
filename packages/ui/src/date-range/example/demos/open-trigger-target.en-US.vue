<template>
  <mp-space direction="column" style="width: 100%; min-width: 0">
    <mp-radio-group
      v-model="target"
      :options="[
        { label: 'Whole field', value: 'field' },
        { label: 'Icon only', value: 'icon' },
      ]"
    />
    <label><mp-switch v-model="editable" /> Allow editing / Search</label>
    <mp-date-range v-model="value" edit-mode="direct" :open-trigger-target="target" :input-editable="editable" />
    <p>Turn editing off to copy the existing text. In icon-only mode, editing keeps the panel closed.</p>
  </mp-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const target = ref<'field' | 'icon'>('icon')
const editable = ref(true)
const value = ref(['2026-10-27', '2026-10-28'])
</script>

<style scoped>
p {
  overflow-wrap: anywhere;
}
</style>
