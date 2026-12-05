<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
type OptionsLoader<T> = (query: string, context: { signal: AbortSignal }) => readonly T[] | Promise<readonly T[]>

const loading = ref(true)
const requests = new Set<(failed?: boolean) => void>()
const pending = ref(0)
const status = ref('Waiting for data')
const load: OptionsLoader<string> = (query, { signal }) =>
  new Promise((resolve, reject) => {
    const finish = (failed = false) => {
      requests.delete(finish)
      pending.value = requests.size
      signal.removeEventListener('abort', cancel)
      if (failed) {
        reject(new Error('Candidate request failed'))
      } else {
        resolve(['Alice', 'Bob'].filter((name) => name.toLowerCase().includes(query.toLowerCase())))
      }
    }
    const cancel = () => finish()
    requests.add(finish)
    pending.value = requests.size
    signal.addEventListener('abort', cancel, { once: true })
  })
function settle(failed = false) {
  status.value = failed ? 'Failed; type to retry' : 'Data received'
  ;[...requests].forEach((finish) => finish(failed))
}
onBeforeUnmount(() => settle())
</script>
<template>
  <mp-space direction="column" style="width: 100%" :size="16">
    <h4>Manual loading</h4>
    <mp-switch v-model="loading" aria-label="Manual loading" />
    <mp-mention
      edit-mode="direct"
      :loading="loading"
      :options="['Alice', 'Bob']"
      placeholder="Type @ to mention someone"
    />
    <mp-mention
      edit-mode="direct"
      type="textarea"
      :loading="loading"
      :options="['Alice', 'Bob']"
      placeholder="Type @ in this multiline field"
    />
    <p>
      loading controls the display. Both inputs remain editable. The event returns Promise Loading does not disable
      editing or await notification handlers.
    </p>
    <h4>Remote candidates</h4>
    <mp-mention edit-mode="direct" :options="load" placeholder="Input @a, Type @a" @load-error="() => {}" />
    <mp-space>
      <mp-button :disabled="!pending" @click="settle()">Resolve</mp-button>
      <mp-button :disabled="!pending" @click="settle(true)">Reject</mp-button>
    </mp-space>
    <p role="status">{{ pending ? 'Pending; editing remains available' : status }}</p>
  </mp-space>
</template>
