<template>
  <div class="drag-demo-surface">
    <mp-drag
      ref="drag2"
      style="left: 16px; top: 16px"
      axis="x"
      :boundary="{ top: 12, right: 12, bottom: 12, left: 12 }"
      :popup-container="false"
    >
      <mp-button status="primary">Horizontal dragging only</mp-button>
    </mp-drag>
  </div>
</template>

<style scoped lang="less">
.drag-demo-surface {
  position: relative;
  height: 180px;
  overflow: hidden;
  border: 1px dashed var(--mp-sys-color-border-default);
  border-radius: 8px;
}
</style>
