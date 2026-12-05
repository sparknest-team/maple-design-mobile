<script setup lang="ts"></script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="right-align">
      <h4>Right Align</h4>
      <mp-space justify="flex-end" :size="['2.666vmin', '2.666vmin']">
        <mp-button>Button1</mp-button>
        <mp-button>Button2</mp-button>
      </mp-space>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="center">
      <h4>Align Center</h4>
      <mp-space justify="center" :size="['2.666vmin', '2.666vmin']">
        <mp-button>Button1</mp-button>
        <mp-button>Button2</mp-button>
      </mp-space>
    </section>

    <section class="demo-comparison-case demo-comparison-case--3" data-comparison-scene="between">
      <h4>Space Between</h4>
      <mp-space justify="space-between" :size="['2.666vmin', '2.666vmin']">
        <mp-button>Button1</mp-button>
        <mp-button>Button2</mp-button>
      </mp-space>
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
