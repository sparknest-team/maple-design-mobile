<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import type { CascaderOption } from '@maple-design/ui-vue'

const roots = () => [{ value: 'root', label: '远程分组', isLeaf: false }]
const options = ref<CascaderOption[]>(roots())
const requests = shallowRef<((children?: CascaderOption[]) => void)[]>([])
const stale = shallowRef<((children?: CascaderOption[]) => void)[]>([])
const status = ref('展开 远程分组 后选择返回结果')
const loadMore = (_option: CascaderOption, done: (children?: CascaderOption[]) => void) => {
  requests.value = [...requests.value, done]
}
function settle(success: boolean) {
  const callbacks = requests.value
  requests.value = []
  callbacks.forEach((done) => done(success ? [{ value: 'leaf', label: '已加载子项', isLeaf: true }] : undefined))
  status.value = success ? '子项已返回' : 'done() 结束等待，可重新展开重试'
}
function replace() {
  stale.value = [...stale.value, ...requests.value]
  requests.value = []
  options.value = roots()
  status.value = '已替换数据，旧回调失效'
}
function settleOld() {
  stale.value.forEach((done) => done([{ value: 'stale', label: '过期子项', isLeaf: true }]))
  stale.value = []
  status.value = '旧请求已返回，不应出现 过期子项'
}
</script>
<template>
  <mp-space direction="column" size="lg">
    <mp-cascader :options="options" edit-mode="direct" :load-more="loadMore" placeholder="展开远程分组" />
    <mp-cascader-panel :options="options" :load-more="loadMore" />
    <mp-space wrap>
      <mp-button :disabled="!requests.length" @click="settle(true)">返回子项</mp-button>
      <mp-button :disabled="!requests.length" @click="settle(false)">结束并重试</mp-button>
      <mp-button @click="replace">替换数据</mp-button>
      <mp-button :disabled="!stale.length" @click="settleOld">返回旧请求</mp-button>
    </mp-space>
    <p role="status">{{ status }}</p>
    <p>调用 done(children) 加入子项，调用 done() 后可以重试。</p>
  </mp-space>
</template>
