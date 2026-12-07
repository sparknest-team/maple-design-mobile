<script setup></script>

<template>
  <mp-popover title="Device status">
    <mp-button status="primary">Basic usage</mp-button>
    <template #content>
      <p>Device: production line A-03</p>
      <p>Status: running</p>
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
