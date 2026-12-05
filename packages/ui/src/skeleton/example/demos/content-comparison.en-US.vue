<script setup lang="ts"></script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="custom-rows-width">
      <h4>Custom Rows Width</h4>
      <mp-skeleton title :rows="3" :rows-width="['200px', '100px', '50px']">Loaded data</mp-skeleton>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="display-card">
      <h4>Display Card</h4>
      <mp-skeleton title avatar card :rows="3">Loaded data</mp-skeleton>
    </section>
  </div>
</template>

<style scoped lang="less">
.demo-comparison {
  display: grid;
  gap: 24px;
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case {
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case > h4 {
  margin: 0 0 12px;
  font-size: 14px;
}
</style>
