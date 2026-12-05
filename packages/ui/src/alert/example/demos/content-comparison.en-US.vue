<script setup lang="ts"></script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="title">
      <h4>Title</h4>
      <mp-alert title="Pride and Prejudice" />
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="center">
      <h4>center</h4>
      <mp-alert message="I cannot say when or where I first fell in love with you." center />
    </section>

    <section class="demo-comparison-case demo-comparison-case--3" data-comparison-scene="banner">
      <h4>banner</h4>
      <mp-alert message="I cannot say when or where I first fell in love with you." banner />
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
