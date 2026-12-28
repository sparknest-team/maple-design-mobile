<script setup></script>

<template>
  <mp-space direction="column" size="lg">
    <mp-statistic title="Account balance" :value="125670" prefix="$" show-group-separator />
    <mp-statistic
      title="Growth rate"
      :value="12.8"
      :precision="1"
      suffix="%"
      :value-style="{ color: 'var(--mp-sys-color-status-success)' }"
    >
      <template #prefix>▲</template>
    </mp-statistic>
    <mp-statistic
      title="Bounce rate"
      :value="3.2"
      :precision="1"
      suffix="%"
      :value-style="{ color: 'var(--mp-sys-color-status-danger)' }"
    >
      <template #prefix>▼</template>
    </mp-statistic>
  </mp-space>
</template>

<style scoped>
.statistic-example__hint {
  margin: 0 0 12px;
  color: var(--mp-sys-color-content-tertiary);
  font-size: var(--mp-font-size-sm);
  line-height: 1.5;
}
</style>
