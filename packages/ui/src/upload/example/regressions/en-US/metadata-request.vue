<script setup>
import { onBeforeUnmount, onDeactivated, ref, shallowRef } from 'vue'
import { useUploader } from '@maple-design/ui-vue'

const endpoint = ref('')
const files = ref([])
const signatures = shallowRef([])
const payloads = shallowRef([])
const sent = ref(0)
const successes = ref(0)
const errors = ref(0)
const response = ref(null)
let sequence = 0
function wait(queue, file) {
  return new Promise((resolve, reject) => {
    queue.value = [...queue.value, { file, resolve, reject }]
  })
}
function finish(queue, kind) {
  const jobs = queue.value
  queue.value = []
  jobs.forEach((job) => job.resolve(kind === 'signature' ? { token: job.file.name } : { auditMarker: 'audit-local' }))
}
const uploader = useUploader({
  modelValue: () => files.value,
  onUpdateModelValue: (value) => {
    files.value = value
  },
  request:
    () =>
    async (file, { signal }) => {
      const [sig, payload] = await Promise.all([wait(signatures, file), wait(payloads, file)])
      if (signal.aborted) {
        throw new DOMException('Aborted', 'AbortError')
      }
      sent.value++
      return {
        local: true,
        url: `${endpoint.value}/${file.name}`,
        sig,
        payload,
      }
    },
  autoUpload: () => false,
  resolveType: () => 'file',
  onSuccess: (file) => {
    successes.value++
    response.value = file.response
  },
  onError: () => {
    errors.value++
  },
})
function add() {
  return uploader.addFiles([
    new File(['Synthetic upload audit only.'], `metadata-${++sequence}.txt`, { type: 'text/plain' }),
  ])
}
function cleanup() {
  uploader.abort()
  finish(signatures, 'signature')
  finish(payloads, 'payload')
}
function finishSignatures() {
  finish(signatures, 'signature')
}
function finishPayloads() {
  finish(payloads, 'payload')
}
function rejectSignatures() {
  rejectPending(signatures, 'signature')
}
function rejectPayloads() {
  rejectPending(payloads, 'payload')
}
function rejectPending(queue, kind) {
  const jobs = queue.value
  queue.value = []
  jobs.forEach((job) => job.reject(new Error(`Synthetic ${kind} rejection`)))
}
function reset() {
  cleanup()
  uploader.reset()
  sent.value = 0
  successes.value = 0
  errors.value = 0
  response.value = null
}
onBeforeUnmount(cleanup)
onDeactivated(cleanup)
</script>
<template>
  <section class="metadata-upload-demo">
    <p>
      Uses a managed Promise request with async metadata preparation. Signature and payload await manual completion; no
      network address is contacted.
    </p>
    <label>Local upload endpoint <mp-input v-model="endpoint" placeholder="http://127.0.0.1:4197/upload" /></label>
    <mp-space wrap>
      <mp-button :disabled="files.length > 0" @click="add">Add synthetic file</mp-button>
      <mp-button
        :disabled="!endpoint || !files.some((file) => ['ready', 'error', 'canceled'].includes(file.status))"
        @click="uploader.submit()"
        >Submit metadata request</mp-button
      >
      <mp-button :disabled="!files.some((file) => file.status === 'uploading')" @click="uploader.abort()"
        >Cancel metadata request</mp-button
      >
      <mp-button :disabled="!signatures.length" @click="finishSignatures">Resolve signature</mp-button>
      <mp-button :disabled="!payloads.length" @click="finishPayloads">Resolve payload</mp-button>
      <mp-button :disabled="!signatures.length" @click="rejectSignatures">Reject signature</mp-button>
      <mp-button :disabled="!payloads.length" @click="rejectPayloads">Reject payload</mp-button>
      <mp-button @click="reset">Reset metadata demo</mp-button>
    </mp-space>
    <mp-upload v-model="files" :show-upload-button="false" :show-retry-button="false" :preview="false" />
    <p role="status">
      Signature pending: {{ signatures.length }}; Payload pending: {{ payloads.length }}; Sent: {{ sent }}; Success:
      {{ successes }}; Errors: {{ errors }}
    </p>
    <p>Model: {{ files.map((file) => file.name + ': ' + file.status).join(', ') || 'empty' }}</p>
    <pre>{{ response }}</pre>
  </section>
</template>
