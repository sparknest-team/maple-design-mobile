<template>
  <div class="mp-range-endpoint-switch">
    <button
      v-for="(label, index) in labels"
      :key="index"
      type="button"
      :class="buttonClass"
      :disabled="disabled || locked?.[index]"
      :aria-pressed="activeIndex === index"
      @click="$emit('activate', index)"
    >
      <span :class="labelClass">{{ label }}</span>
      <small><slot :index="index" /></small>
    </button>
  </div>
</template>
<script setup lang="ts">
defineProps<{
  labels: readonly string[]
  activeIndex: number
  disabled?: boolean
  locked?: readonly boolean[]
  buttonClass?: string
  labelClass?: string
}>()
defineEmits<{ activate: [index: number] }>()
</script>
