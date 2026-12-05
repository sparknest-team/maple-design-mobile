<script setup></script>

<template>
  <mp-popover disabled>
    <mp-button status="primary" disabled>Disable popover</mp-button>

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
