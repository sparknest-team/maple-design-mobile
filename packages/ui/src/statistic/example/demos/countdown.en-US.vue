<script setup></script>

<template>
  <mp-space direction="column" size="lg">
    <mp-statistic title="Countdown">
      <mp-countdown :time="2 * 60 * 60 * 1000" />
    </mp-statistic>
    <mp-statistic title="Event countdown">
      <mp-countdown :time="4 * 24 * 60 * 60 * 1000" format="DD days HH hours mm minutes ss seconds" />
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
