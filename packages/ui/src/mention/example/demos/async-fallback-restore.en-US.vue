<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const content = ref('Contact @[shuai.meng], @[xiaoming], @[lisi]')
const saved = ref(content.value)
const names = ref<Record<string, string>>({ 'shuai.meng': 'Shuai Meng', xiaoming: 'Alex', lisi: 'Sam Lee' })
const generation = ref(0)
const readPretty = ref(false)
const loading = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

// fallback Reads the current data synchronously. If no match is found, returns undefined.
const fallbackOption = (value: string | number | boolean) => {
  const label = names.value[String(value)]
  return label === undefined ? undefined : { value, label }
}

function saveAndReload() {
  // This example saves in memory. In production, persist content.value, Press again ID Request name.
  saved.value = content.value
  if (timer) {
    clearTimeout(timer)
  }
  names.value = {}
  content.value = saved.value
  generation.value++ // Remount to reopen the saved data.
  loading.value = true
  timer = setTimeout(() => {
    names.value = { 'shuai.meng': 'Shuai Meng', xiaoming: 'Alex', lisi: 'Sam Lee' }
    loading.value = false
  }, 1500)
}

onBeforeUnmount(() => {
  if (timer) {
    clearTimeout(timer)
  }
})
</script>

<template>
  <mp-space direction="column" style="width: 100%" :size="12" data-demo="mention-async-fallback-restore">
    <p>Save and reload to resolve names asynchronously.</p>
    <mp-mention
      :key="generation"
      v-model="content"
      atomic
      type="textarea"
      :options="[]"
      :fallback-option="fallbackOption"
      :read-pretty="readPretty"
      aria-label="Reinitialized mentions"
    />
    <mp-space wrap>
      <mp-button @click="saveAndReload">Save and reload</mp-button>
      <mp-button @click="readPretty = !readPretty">{{ readPretty ? 'Edit' : 'Read' }}</mp-button>
    </mp-space>
    <div role="status">{{ loading ? 'Loading names…' : 'Names loaded' }}</div>
    <div>
      Saved value: <code data-saved-value>{{ saved }}</code>
    </div>
  </mp-space>
</template>
