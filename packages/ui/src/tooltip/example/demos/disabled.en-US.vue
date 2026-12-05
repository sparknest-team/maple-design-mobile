<script setup></script>

<template>
  <mp-tooltip content="Tooltip" disabled>
    <mp-button status="primary">Disabled hint</mp-button>
  </mp-tooltip>

  <div style="margin-bottom: 100px"></div>
</template>

<style lang="less" scoped>
.placement-container {
  height: 250px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
