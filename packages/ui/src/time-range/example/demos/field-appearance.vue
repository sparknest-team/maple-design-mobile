<script setup>
import { ref } from 'vue'

const value = ref(['09:00', '18:00'])
const hint = ref(false)
const error = ref(false)
</script>

<template>
  <mp-space direction="column" :size="12" style="width: 100%">
    <mp-checkbox v-model="hint">浮动提示</mp-checkbox>
    <mp-checkbox v-model="error">显式错误状态</mp-checkbox>
    <mp-time-range
      v-model="value"
      format="HH:mm"
      variant="outline"
      :placeholder="['开始时间', '结束时间']"
      :hint="hint"
      :status="error ? 'danger' : undefined"
      separator=" → "
    />
    <span>{{ value }}</span>
  </mp-space>
</template>
