<script setup lang="ts"></script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="caption">
      <h4>Caption</h4>
      <mp-space :size="24" wrap>
        <mp-image width="200" src="/cat.jpg" title="A cat" description="Footer inside the image" />
        <mp-image
          width="200"
          src="/cat2.jpg"
          title="A cat"
          description="Footer outside the image"
          footer-position="outer"
        />
      </mp-space>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="extra">
      <h4>Extra footer</h4>
      <mp-space :size="24" wrap>
        <mp-image width="200" src="/cat.jpg" title="A cat" description="Extra content inside">
          <template #extra>
            <span class="extra">Extra</span>
          </template>
        </mp-image>
        <mp-image width="200" src="/cat.jpg" title="A cat" description="Extra content outside" footer-position="outer">
          <template #extra>
            <span class="extra extra--outer">Extra</span>
          </template>
        </mp-image>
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

.demo-comparison-case--2 {
  .extra {
    padding: 2px 8px;
    color: #fff;
    font-size: 12px;
    background: rgb(0 0 0 / 45%);
    border-radius: 10px;
  }

  .extra--outer {
    color: currentColor;
    background: var(--mp-sys-color-fill-subtle);
  }
}
</style>
