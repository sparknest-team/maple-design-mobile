<template>
  <mp-space :size="16" wrap>
    <mp-image width="160" height="120" src="data:image/png;base64,AA==" />
    <mp-image width="160" height="120" src="data:image/png;base64,AA==" alt="Custom error content">
      <template #error>
        <div class="error-slot">Load failed</div>
      </template>
    </mp-image>
  </mp-space>
</template>

<style scoped>
.error-slot {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: var(--mp-sys-color-content-tertiary);
  font-size: 12px;
}
</style>
