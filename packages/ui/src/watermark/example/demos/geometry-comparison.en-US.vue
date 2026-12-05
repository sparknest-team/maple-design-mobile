<script setup lang="ts"></script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="custom-gap">
      <h4>Custom Gap</h4>
      <mp-watermark content="Maple" :gap="[40, 40]">
        <div class="watermark-wrapper"></div>
      </mp-watermark>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="custom-offset">
      <h4>Custom Offset</h4>
      <mp-watermark content="Maple" :offset="[20, 20]">
        <div class="watermark-wrapper"></div>
      </mp-watermark>
    </section>

    <section class="demo-comparison-case demo-comparison-case--3" data-comparison-scene="custom-rotate">
      <h4>Custom Rotate</h4>
      <mp-watermark content="Maple" :rotate="22" :offset="[0, 20]">
        <div class="watermark-wrapper"></div>
      </mp-watermark>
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

.demo-comparison-case--1 {
  .watermark-wrapper {
    width: 100%;
    height: 200px;
  }
}
.demo-comparison-case--2 {
  .watermark-wrapper {
    width: 100%;
    height: 200px;
  }
}
.demo-comparison-case--3 {
  .watermark-wrapper {
    width: 100%;
    height: 200px;
  }
}
</style>
