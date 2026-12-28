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
.countdown-example-block {
  background: var(--mp-sys-color-action-primary);
  color: var(--mp-color-white);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  padding: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.countdown-example-colon {
  margin: 0 5px;
  font-size: 18px;
  font-weight: 500;
}
</style>
