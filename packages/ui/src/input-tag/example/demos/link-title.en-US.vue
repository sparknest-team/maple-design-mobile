<script setup lang="ts">
import { ref } from 'vue'

const links = ref<string[]>([])
const error = ref('')
const submitted = ref<string[] | null>(null)

// Mock API: resolve the link title on the server and pass the signal to fetch.
async function searchLinks(query: string, { signal }: { signal: AbortSignal }) {
  let url: URL
  try {
    url = new URL(query.trim())
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) {
      return []
    }
  } catch {
    return []
  }
  const titles: Record<string, string> = { 'vuejs.org': 'Vue.js', 'github.com': 'GitHub' }
  if (!titles[url.hostname]) {
    return []
  }
  error.value = ''
  await new Promise<void>((resolve, reject) => {
    const cancel = () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', cancel)
      resolve()
    }, 400)
    if (signal.aborted) {
      cancel()
    } else {
      signal.addEventListener('abort', cancel, { once: true })
    }
  })
  return [{ value: query.trim(), label: titles[url.hostname] }]
}
</script>

<template>
  <mp-space direction="column" style="width: 100%" :size="12">
    <p>
      Paste or enter https://vuejs.org or https://github.com; Paste or type one of the example URLs to resolve its
      title.
    </p>
    <mp-input-tag
      v-model="links"
      :options="searchLinks"
      :min-search-length="8"
      :search-delay="300"
      auto-commit-single
      unique-value
      placeholder="Paste or type a URL"
      aria-label="Paste or type a URL"
      clearable
      @load-error="error = 'Could not fetch the title.'"
    />
    <p v-if="error" role="alert">{{ error }}</p>
    <mp-button :disabled="!links.length" @click="submitted = [...links]">Submit</mp-button>
    <pre v-if="submitted !== null" aria-live="polite">{{ JSON.stringify({ links: submitted }, null, 2) }}</pre>
  </mp-space>
</template>
