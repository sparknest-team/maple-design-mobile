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
    <p>托管 request 异步元数据准备；签名与附加负载分别等待手动返回，默认不访问任何网络地址。</p>
    <label
      >Local upload endpoint <mp-input v-model="endpoint" edit-mode="direct" placeholder="http://127.0.0.1:4197/upload"
    /></label>
    <mp-space wrap>
      <mp-button :disabled="files.length > 0" @click="add">加入合成文件</mp-button>
      <mp-button
        :disabled="!endpoint || !files.some((file) => ['ready', 'error', 'canceled'].includes(file.status))"
        @click="uploader.submit()"
        >提交元数据请求</mp-button
      >
      <mp-button :disabled="!files.some((file) => file.status === 'uploading')" @click="uploader.abort()"
        >取消元数据请求</mp-button
      >
      <mp-button :disabled="!signatures.length" @click="finishSignatures">返回签名</mp-button>
      <mp-button :disabled="!payloads.length" @click="finishPayloads">返回负载</mp-button>
      <mp-button :disabled="!signatures.length" @click="rejectSignatures">拒绝签名</mp-button>
      <mp-button :disabled="!payloads.length" @click="rejectPayloads">拒绝负载</mp-button>
      <mp-button @click="reset">重置元数据示例</mp-button>
    </mp-space>
    <mp-upload
      v-model="files"
      edit-mode="direct"
      :show-upload-button="false"
      :show-retry-button="false"
      :preview="false"
    />
    <p role="status">
      签名等待：{{ signatures.length }}；负载等待：{{ payloads.length }}；发送：{{ sent }}；成功：{{
        successes
      }}；错误：{{ errors }}
    </p>
    <p>模型：{{ files.map((file) => file.name + ': ' + file.status).join(', ') || '空' }}</p>
    <pre>{{ response }}</pre>
  </section>
</template>
