<script setup lang="ts">
import { computed, ref } from 'vue'

const value = ref('')
const mode = ref('label')
const caseSensitive = ref(false)
const modes = [
  { value: 'label', label: 'Default: match only label' },
  { value: 'both', label: 'Configuration: value or label' },
]
const options = [
  { value: 'USER_A', label: 'Apple' },
  { value: 'USER_B', label: 'Banana' },
]
const searchFields = computed<('label' | 'value')[]>(() => (mode.value === 'both' ? ['value', 'label'] : ['label']))
</script>
<template>
  <mp-space direction="column" align="stretch" fill>
    <mp-form-item layout="vertical" size="sm" label="Match field">
      <mp-radio-group v-model="mode" aria-label="Match field" :options="modes" variant="enclosed" size="sm" />
    </mp-form-item>
    <mp-space><mp-switch v-model="caseSensitive" /><span>Match case</span></mp-space>
    <mp-select
      v-model="value"
      :options="options"
      :case-sensitive="caseSensitive"
      :search-fields="searchFields"
      :search-delay="0"
      filterable
      placeholder="Input Apple, apple or USER_A"
    />
    <p>
      Default search label, Case insensitive. With two fields configured,, USER_A and Apple can find the same option.
    </p>
  </mp-space>
</template>
