<script setup lang="ts">
import { ref } from 'vue'
type OptionsLoader<T> = (query: string, context: { signal: AbortSignal }) => readonly T[] | Promise<readonly T[]>

const localValue = ref('')
const remoteValue = ref('')
const autoValue = ref('')
const people = [
  { value: 'xiaoming', label: 'Alex' },
  { value: 'xiaohong', label: 'Emma' },
  { value: 'lisi', label: 'Sam Lee' },
]

// In your app, call the API here and pass the signal to fetch.
const searchPeople: OptionsLoader<(typeof people)[number]> = (query, { signal }) =>
  new Promise((resolve) => {
    const finish = () => {
      signal.removeEventListener('abort', cancel)
      const keyword = query.toLowerCase()
      resolve(people.filter((person) => person.value.includes(keyword) || person.label.includes(query)))
    }
    // Simulate varying network latency. Change search terms quickly to observe loading and the latest result.
    const timer = setTimeout(finish, query.toLowerCase().startsWith('x') ? 1400 : 450)
    const cancel = () => {
      clearTimeout(timer)
      resolve([])
    }
    if (signal.aborted) {
      cancel()
    } else {
      signal.addEventListener('abort', cancel, { once: true })
    }
  })
</script>

<template>
  <mp-space direction="column" style="width: 100%" :size="12" data-demo="mention-search-options">
    <p>
      Filter local candidates by account or name. For asynchronous search, quickly switch from @xi Change to @lisi,
      Observe dropdown loading and the latest results.
    </p>
    <p>
      Local options match ID or name. For remote search, quickly change @xi to @lisi to see loading and the latest
      results.
    </p>
    <mp-mention v-model="localValue" atomic :options="people" aria-label="Local people search" />
    <mp-mention
      v-model="remoteValue"
      atomic
      :options="searchPeople"
      :min-search-length="2"
      aria-label="Remote people search"
    />
    <p>Automatically commit the only matching candidate.</p>
    <mp-mention
      v-model="autoValue"
      atomic
      :options="searchPeople"
      :min-search-length="2"
      :search-delay="250"
      auto-commit-single
      aria-label="Commit single result"
    />
    <div>
      Local value: <code data-local-value>{{ localValue }}</code>
    </div>
    <div>
      Remote value: <code data-remote-value>{{ remoteValue }}</code>
    </div>
  </mp-space>
</template>
