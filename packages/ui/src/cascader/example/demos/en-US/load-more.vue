<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import type { CascaderOption } from '@maple-design/ui-vue'

const roots = () => [{ value: 'root', label: 'Remote group', isLeaf: false }]
const options = ref<CascaderOption[]>(roots())
const requests = shallowRef<((children?: CascaderOption[]) => void)[]>([])
const stale = shallowRef<((children?: CascaderOption[]) => void)[]>([])
const status = ref('Expand Remote group, then settle below')
const loadMore = (_option: CascaderOption, done: (children?: CascaderOption[]) => void) => {
  requests.value = [...requests.value, done]
}
function settle(success: boolean) {
  const callbacks = requests.value
  requests.value = []
  callbacks.forEach((done) => done(success ? [{ value: 'leaf', label: 'Loaded child', isLeaf: true }] : undefined))
  status.value = success ? 'Children received' : 'Retry by expanding again'
}
function replace() {
  stale.value = [...stale.value, ...requests.value]
  requests.value = []
  options.value = roots()
  status.value = 'Data replaced; old callbacks are invalid'
}
function settleOld() {
  stale.value.forEach((done) => done([{ value: 'stale', label: 'Stale child', isLeaf: true }]))
  stale.value = []
  status.value = 'Old responses must not add Stale child'
}
</script>
<template>
  <mp-space direction="column" size="lg">
    <mp-cascader :options="options" edit-mode="direct" :load-more="loadMore" placeholder="Expand remote group" />
    <mp-cascader-panel :options="options" :load-more="loadMore" />
    <mp-space wrap>
      <mp-button :disabled="!requests.length" @click="settle(true)">Resolve</mp-button>
      <mp-button :disabled="!requests.length" @click="settle(false)">Retry</mp-button>
      <mp-button @click="replace">Replace data</mp-button>
      <mp-button :disabled="!stale.length" @click="settleOld">Resolve old</mp-button>
    </mp-space>
    <p role="status">{{ status }}</p>
    <p>Call done(children) to add children or done() to allow another attempt.</p>
  </mp-space>
</template>
