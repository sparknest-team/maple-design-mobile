<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(['2026-10-19', '2026-10-22'])
const allowed = ref(true)
const status = ref('Clear, review the draft, then confirm')
function beforeCommit(
  { value: next }: { value: unknown },
  _done: (allow?: boolean) => void,
  { signal }: { signal: AbortSignal },
) {
  status.value = 'Waiting for beforeCommit'
  return new Promise<boolean>((resolve) => {
    const finish = (accept: boolean) => {
      clearTimeout(timer)
      signal.removeEventListener('abort', cancel)
      resolve(accept)
    }
    const cancel = () => finish(false)
    const timer = setTimeout(() => {
      status.value = allowed.value ? `Committed: ${JSON.stringify(next)}` : 'Rejected; model preserved'
      finish(allowed.value)
    }, 600)
    signal.addEventListener('abort', cancel, { once: true })
    if (signal.aborted) {
      cancel()
    }
  })
}
</script>
<template>
  <mp-space direction="column" :size="16">
    <mp-switch v-model="allowed" aria-label="Allow commit" />
    <p>Allow commits with the switch; otherwise confirmation is rejected.</p>
    <mp-date-range
      v-model="value"
      edit-mode="popup"
      clearable
      :empty-value="null"
      value-format="YYYY-MM-DD"
      :before-commit="beforeCommit"
    />
    <mp-button @click="value = ['2026-10-19', '2026-10-22']">Restore range</mp-button>
    <p role="status">{{ status }}</p>
    <p>
      Committed model: <output>{{ JSON.stringify(value) }}</output>
    </p>
    <p>
      Clearing the trigger opens an empty draft. Cancel restores the previous range. Confirm runs the guard and submits.
      null.Clearing opens an empty draft; cancel restores the range and confirm runs the guard before committing null.
    </p>
  </mp-space>
</template>
