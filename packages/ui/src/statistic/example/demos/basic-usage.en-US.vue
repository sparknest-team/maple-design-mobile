<script setup></script>

<template>
  <mp-space direction="column" size="lg">
    <mp-statistic title="Downloads" :value="125670" show-group-separator />
    <mp-statistic title="Comment count" extra="Compared with yesterday" :value="40509" :precision="2" />
    <mp-statistic title="Active users" value="1.28k" />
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
