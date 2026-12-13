<script setup>
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'
import ModelOutput from '../components/ModelOutput.vue'

const form = ref()
const editMode = ref('popup')
const disabled = ref(false)
const readonly = ref(false)
const model = ref({ title: '原名称', note: '原备注', department: 'dev' })

const choices = [
  { value: 'dev', label: '研发' },
  { value: 'design', label: '设计' },
]

const rules = { title: [(value) => Boolean(value) || '名称必填'] }

const scenario = ref('success')
const scenarios = [
  { value: 'success', label: '保存成功' },
  { value: 'failure', label: '保存失败，保留草稿' },
  { value: 'reset', label: '等待期间重置表单' },
  { value: 'disabled', label: '等待期间设为禁用' },
  { value: 'readonly', label: '等待期间设为只读' },
]
const pending = shallowRef()
const result = ref('尚未保存')
const current = computed(() => JSON.stringify(model.value))
function save(value, { signal }) {
  return new Promise((resolve, reject) => {
    const timer = { id: undefined }
    let settled = false
    const task = {
      value,
      finish(error, aborted = false) {
        if (settled) {
          return
        }
        settled = true
        clearTimeout(timer.id)
        signal.removeEventListener('abort', abort)
        if (pending.value === task) {
          pending.value = undefined
        }
        result.value = aborted ? '保存已取消，旧结果不会提交' : error ? '保存失败，保留草稿' : '保存成功'
        if (error) {
          reject(new Error('模拟保存失败，请重试'))
        } else {
          resolve(aborted ? false : undefined)
        }
      },
    }
    const abort = () => task.finish(false, true)
    if (signal.aborted) {
      abort()
      return
    }
    signal.addEventListener('abort', abort, { once: true })
    pending.value = task
    result.value = '模拟保存中（1.2 秒）'
    timer.id = setTimeout(() => {
      if (scenario.value === 'reset') {
        form.value.resetFields()
      } else if (scenario.value === 'disabled') {
        disabled.value = true
      } else if (scenario.value === 'readonly') {
        readonly.value = true
      } else {
        task.finish(scenario.value === 'failure')
      }
    }, 1200)
  })
}
onBeforeUnmount(() => pending.value?.finish(false, true))
</script>
<template>
  <mp-space direction="column" align="stretch" :size="16">
    <mp-form-item layout="vertical" size="sm" label="异步保存场景">
      <mp-radio-group v-model="scenario" aria-label="异步保存场景" :options="scenarios" variant="enclosed" size="sm" />
    </mp-form-item>
    <mp-checkbox v-model="disabled">禁用状态示例</mp-checkbox>
    <mp-checkbox v-model="readonly">只读状态示例</mp-checkbox>
    <p>编辑名称、备注或部门并保存，模拟等待 1.2 秒。选择保存结果，或在等待时禁用、只读、重置，观察草稿是否提交。</p>
    <mp-form ref="form" :model="model" :edit-mode="editMode" :disabled="disabled" :readonly="readonly" :rules="rules">
      <mp-form-item field="title" label="事务名称"
        ><mp-input v-model="model.title" :before-commit="save"
      /></mp-form-item>
      <mp-form-item field="note" label="事务备注"
        ><mp-textarea v-model="model.note" :before-commit="save"
      /></mp-form-item>
      <mp-form-item field="department" label="事务部门"
        ><mp-select v-model="model.department" :options="choices" filterable :before-commit="save"
      /></mp-form-item>
    </mp-form>
    <mp-space>
      <mp-button @click="form.resetFields()">重置状态示例</mp-button>
    </mp-space>
    <p role="status" aria-label="事务保存状态">{{ result }}</p>
    <ModelOutput aria-label="事务当前模型">{{ current }}</ModelOutput>
  </mp-space>
</template>
