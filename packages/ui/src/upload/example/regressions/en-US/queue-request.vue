<script setup lang="ts">
import { onBeforeUnmount, onDeactivated, ref } from 'vue'
import type { UploadFileItem, UploadInstance, UploadProps } from '@maple-design/ui-vue'

const files = ref<UploadFileItem[]>([])
const uploader = ref<UploadInstance>()
const failOnce = ref(false)
const activeRequests = ref(0)
const timers = new Set<ReturnType<typeof setInterval>>()
const attempts = new Map<string, number>()
const exampleUrls = new Set<string>()
let sequence = 0

function addExample() {
  const file = new File(['Local upload demo; no network.'], `example-${++sequence}.txt`, { type: 'text/plain' })
  const url = URL.createObjectURL(file)
  exampleUrls.add(url)
  files.value = [
    ...files.value,
    {
      uid: `demo-queue-${sequence}`,
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      url,
      status: 'ready',
      percent: 0,
    },
  ]
}

const request: NonNullable<UploadProps['request']> = (file, { signal, onProgress }) => {
  const attempt = (attempts.get(file.uid) ?? 0) + 1
  attempts.set(file.uid, attempt)
  const shouldFail = failOnce.value && attempt === 1
  let percent = 0
  return new Promise((resolve, reject) => {
    const stop = () => {
      clearInterval(timer)
      timers.delete(timer)
      activeRequests.value = timers.size
    }
    const timer = setInterval(() => {
      percent += 10
      onProgress(percent)
      if (percent >= 100) {
        stop()
        if (shouldFail) {
          reject(new Error('Simulated first-attempt failure'))
        } else {
          resolve({ ok: true, attempt })
        }
      }
    }, 200)
    timers.add(timer)
    activeRequests.value = timers.size
    signal.addEventListener(
      'abort',
      () => {
        stop()
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
}

function cleanup() {
  uploader.value?.abort()
  timers.forEach((timer) => clearInterval(timer))
  timers.clear()
  activeRequests.value = 0
}
onBeforeUnmount(() => {
  cleanup()
  exampleUrls.forEach((url) => URL.revokeObjectURL(url))
  exampleUrls.clear()
})
onDeactivated(cleanup)
</script>

<template>
  <div>
    <p>Local request simulation with cancel, retry and manual submit; no network.</p>
    <mp-checkbox v-model="failOnce" edit-mode="direct">Fail first attempt (retry succeeds)</mp-checkbox>
    <mp-space wrap>
      <mp-button @click="addExample">Add example file</mp-button>
      <mp-button @click="uploader?.submit()">Submit queue</mp-button>
    </mp-space>
    <mp-upload ref="uploader" v-model="files" edit-mode="direct" multiple :auto-upload="false" :request="request" />
    <p>
      Queue status：{{ files.map((file) => `${file.name}: ${file.status} (${file.percent}%)`).join('；') || 'empty' }}
    </p>
    <p>Active requests：{{ activeRequests }}</p>
  </div>
</template>
