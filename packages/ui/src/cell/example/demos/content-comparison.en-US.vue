<script setup lang="ts"></script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="show-icon">
      <h4>Show Icon</h4>
      <mp-cell title="Table cell">
        <template #icon>
          <m-icon-fire />
        </template>
        <template #extra>
          <m-icon-info-circle-fill />
        </template>
      </mp-cell>
      <mp-cell title="Table cell">
        <template #icon>
          <m-icon-fire />
        </template>
        <template #extra>
          <m-icon-info-circle-fill />
        </template>
      </mp-cell>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="show-desc">
      <h4>Show Description</h4>
      <mp-cell title="Table cell" description="Description">
        <template #icon>
          <m-icon-fire />
        </template>
        <template #extra>
          <m-icon-info-circle-fill />
        </template>
      </mp-cell>
      <mp-cell title="Table cell" description="Description" />
    </section>

    <section class="demo-comparison-case demo-comparison-case--3" data-comparison-scene="show-border">
      <h4>Show Border</h4>
      <mp-cell border> Table cell </mp-cell>
      <mp-cell border> Table cell </mp-cell>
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
