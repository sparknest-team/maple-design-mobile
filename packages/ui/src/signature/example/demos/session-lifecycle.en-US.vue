<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import type { SignatureInstance } from '@maple-design/ui-vue/signature'

const pad = ref<SignatureInstance>()
const visible = ref(true)
const nextCleanup = ref<'none' | 'reset' | 'pause'>('none')
const starts = ref(0)
const signs = ref(0)
const ends = ref(0)
const status = ref('Draw with touch; end is an interaction notification')
let timer: ReturnType<typeof setTimeout> | undefined
function clearPending() {
  if (timer !== undefined) {
    clearTimeout(timer)
  }
  timer = undefined
}
function start() {
  starts.value++
  clearPending()
  const cleanup = nextCleanup.value
  nextCleanup.value = 'none'
  if (cleanup === 'none') {
    status.value = 'Writing'
    return
  }
  status.value = 'Keep touching; the interaction stops in one second'
  timer = setTimeout(() => {
    timer = undefined
    if (cleanup === 'reset') {
      pad.value?.reset()
      status.value = 'Reset; a fresh touchstart is required'
    } else {
      visible.value = false
      status.value = 'Paused; resume and start a new stroke'
    }
  }, 1000)
}
function end() {
  ends.value++
  clearPending()
  if (visible.value) {
    status.value = 'Interaction ended'
  }
}
function resume() {
  visible.value = true
  status.value = 'Resumed; start a fresh stroke'
}
function resetNow() {
  if (!pad.value) {
    return
  }
  clearPending()
  pad.value.reset()
  status.value = 'Reset; a fresh touchstart is required'
}
function arm(cleanup: 'reset' | 'pause') {
  nextCleanup.value = cleanup
  status.value = 'Touch down, then wait one second'
}
onBeforeUnmount(clearPending)
</script>
<template>
  <mp-space direction="column" style="width: 100%" :size="16">
    <p>
      Select auto-reset or deactivate. Draw on the touch surface and hold. Moving again should not resume a canceled
      stroke. Arm a cleanup, then draw and keep the contact down; later moves must not resume the canceled stroke.
    </p>
    <KeepAlive>
      <mp-signature
        v-if="visible"
        ref="pad"
        role="img"
        aria-label="Signature pad"
        @start="start"
        @signing="signs++"
        @end="end"
      />
    </KeepAlive>
    <mp-space wrap>
      <mp-button @click="arm('reset')">Arm reset</mp-button>
      <mp-button @click="arm('pause')">Arm pause</mp-button>
      <mp-button @click="resume">Resume pad</mp-button>
      <mp-button :disabled="!visible" @click="resetNow">Reset now</mp-button>
    </mp-space>
    <p role="status">start: {{ starts }}；signing: {{ signs }}；end: {{ ends }}；{{ status }}</p>
  </mp-space>
</template>
