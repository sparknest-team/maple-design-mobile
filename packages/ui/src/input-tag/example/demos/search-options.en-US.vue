<script setup lang="ts">
import { ref } from 'vue'

const tags = ref<string[]>([])
const singleTag = ref<string | null>(null)
const error = ref('')
const people = [
  { value: 'alice', label: 'Alice · Design' },
  { value: 'alan', label: 'Alan · Product' },
  { value: 'bob', label: 'Bob · Development' },
]

// Mock server search. In production, pass signal Pass fetch.
async function searchPeople(query: string, { signal }: { signal: AbortSignal }) {
  await new Promise<void>((resolve, reject) => {
    const cancel = () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', cancel)
      resolve()
    }, 350)
    if (signal.aborted) {
      cancel()
    } else {
      signal.addEventListener('abort', cancel, { once: true })
    }
  })
  error.value = ''
  return people.filter((person) => person.value.includes(query.toLowerCase()))
}
</script>

<template>
  <mp-space direction="column" style="width: 100%" :size="12">
    <p>
      Type or paste at least two characters. Enter al Choose one of the matches. Enter bob Automatically submit the only
      match.
    </p>
    <p>Type or paste at least two characters. Choose an “al” result, or type “bob” to commit the only result.</p>
    <mp-input-tag
      v-model="tags"
      :options="searchPeople"
      :min-search-length="2"
      :search-delay="250"
      auto-commit-single
      unique-value
      placeholder="Search accounts"
      aria-label="Search accounts"
      @load-error="error = 'Search failed'"
    />
    <p v-if="error" role="alert">{{ error }}</p>
    <p>Saved IDs: {{ JSON.stringify(tags) }}</p>
    <p>Selecting an account replaces the previous value. Press Enter to save an unmatched entry.</p>
    <mp-input-tag
      v-model="singleTag"
      :multiple="false"
      :options="searchPeople"
      :min-search-length="2"
      :search-delay="250"
      auto-commit-single
      placeholder="Single account"
      aria-label="Single account"
    />
    <p>Single ID: {{ JSON.stringify(singleTag) }}</p>
  </mp-space>
</template>
