<script setup lang="ts">
import { reactive, ref } from 'vue'

const content = ref('Contact @[shuai.meng] Follow up')
const fallbackContent = ref('')
const people = [{ value: 'xiaoming', label: 'Alex' }]
const names = reactive<Record<string, string>>({ 'shuai.meng': 'Shuai Meng', xiaoming: 'Alex' })
const fallbackOption = (value: string | number | boolean) => ({ value, label: names[String(value)] ?? String(value) })
</script>

<template>
  <mp-space direction="column" style="width: 100%" :size="12">
    <p>Input @ Type @ to select a person; Backspace removes a whole mention.</p>
    <mp-mention
      v-model="content"
      atomic
      type="textarea"
      :options="people"
      :fallback-option="fallbackOption"
      aria-label="Atomic mentions"
    />
    <mp-button @click="names['shuai.meng'] = 'Shuai Meng (updated)'">Update mock name</mp-button>
    <pre>{{ content }}</pre>
    <p>With no suggestions, enter @xiaoming Without options, type @xiaoming and press Enter to resolve the name.</p>
    <mp-mention
      v-model="fallbackContent"
      atomic
      :options="[]"
      :fallback-option="fallbackOption"
      aria-label="Fallback only"
    />
    <pre>{{ fallbackContent }}</pre>
  </mp-space>
</template>
