<script setup>
import { useId } from 'vue'

const contactLabelId = useId()
</script>

<template>
  <mp-form-item label-component="span">
    <template #label><span :id="contactLabelId">Contact</span></template>
    <div role="group" :aria-labelledby="contactLabelId">
      <mp-input aria-label="Email" />
      <input aria-label="Phone" />
    </div>
  </mp-form-item>
</template>
