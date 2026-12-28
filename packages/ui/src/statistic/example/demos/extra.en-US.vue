<script setup></script>

<template>
  <mp-space direction="column" size="lg">
    <mp-statistic
      title="Revenue"
      :value="9280"
      prefix="$"
      show-group-separator
      extra="Compared with yesterday +12.8%"
    />
    <mp-statistic title="New users" :value="1280" show-group-separator>
      <template #extra>
        <span style="color: var(--mp-sys-color-status-success)">Compared with last week +8.4%</span>
      </template>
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
