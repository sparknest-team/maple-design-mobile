<script setup lang="ts">
const selected = [{ value: 'alice', label: 'Alice', department: 'Design' }]
const formatLabel = (item: { label?: string; department?: string }) => `${item.label} · ${item.department}`
</script>

<template>
  <mp-space direction="column" style="width: 100%" :size="12">
    <p>Format selected text</p>
    <mp-input-tag :default-value="['alice']" :options="selected" :format-label="formatLabel" />
    <p>Customize selected content</p>
    <mp-input-tag :default-value="['alice']" :options="selected">
      <template #label="{ data }"
        ><strong>{{ data.label }}</strong> · {{ data.department }}</template
      >
    </mp-input-tag>
  </mp-space>
</template>
