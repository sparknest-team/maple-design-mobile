<script setup>
import { useId } from 'vue'

const contactLabelId = useId()
</script>

<template>
  <mp-form-item label-component="span">
    <template #label><span :id="contactLabelId">联系方式</span></template>
    <div role="group" :aria-labelledby="contactLabelId">
      <mp-input aria-label="邮箱" />
      <input aria-label="电话" />
    </div>
  </mp-form-item>
</template>
