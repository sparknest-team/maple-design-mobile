<script setup>
import { ref } from 'vue'

const trigger = ref('click')
</script>

<template>
  <mp-form-item layout="vertical" size="sm" label="trigger">
    <mp-radio-group
      v-model="trigger"
      aria-label="trigger"
      :options="[
        { label: 'click', value: 'click' },
        { label: 'hover', value: 'hover' },
        { label: 'contextMenu', value: 'contextMenu' },
      ]"
      variant="enclosed"
      size="sm"
    />
  </mp-form-item>
  <mp-popover style="margin-top: 15px" :trigger="trigger">
    <mp-button status="primary">Trigger</mp-button>

    <template #content>
      <mp-cell>Item</mp-cell>
      <mp-cell>Item</mp-cell>
      <mp-cell>Item</mp-cell>
    </template>
  </mp-popover>
</template>

<style lang="less" scoped>
.placement-container {
  height: 250px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
