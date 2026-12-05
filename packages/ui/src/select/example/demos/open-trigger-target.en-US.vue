<template>
  <mp-space direction="column" align="stretch">
    <mp-radio-group
      v-model="target"
      :options="[
        { label: 'Whole field', value: 'field' },
        { label: 'Icon only', value: 'icon' },
      ]"
    />
    <label><mp-switch v-model="editable" /> Allow editing / Search</label>
    <mp-form-item layout="vertical" hide-label>
      <mp-select
        v-model="value"
        edit-mode="direct"
        :open-trigger-target="target"
        :filterable="editable"
        :options="[
          { value: 'a', label: 'Alpha' },
          { value: 'b', label: 'Beta' },
        ]"
      />
    </mp-form-item>
    <p>Turn editing off to copy the existing text. In icon-only mode, editing keeps the panel closed.</p>
  </mp-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const target = ref<'field' | 'icon'>('icon')
const editable = ref(true)
const value = ref('a')
</script>
