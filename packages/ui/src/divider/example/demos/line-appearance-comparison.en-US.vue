<script setup lang="ts">
const presets = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="size">
      <h4>Spacing &amp; Inset</h4>
      <div>
        <div v-for="size in presets" :key="size">
          <code>inset="{{ size }}" spacing="{{ size }}"</code>
          <mp-divider :inset="size" :spacing="size" />
        </div>
        <p>Number · inset=24, spacing=16</p>
        <mp-divider :inset="24" :spacing="16" />
        <p>CSS length · inset=2rem</p>
        <mp-divider inset="2rem" />
        <p>Asymmetric · inset=[8, 32], spacing=[12, 24]</p>
        <mp-divider :inset="[8, 32]" :spacing="[12, 24]" />
        <p>Vertical · inset=[8, 24], spacing=[12, 20]</p>
        <div class="vertical-preview">
          <span>Before</span>
          <mp-divider orientation="vertical" :inset="[8, 24]" :spacing="[12, 20]" />
          <span>After</span>
        </div>
      </div>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="type">
      <h4>Line Style</h4>
      <div>
        <p>solid</p>
        <mp-divider />
        <p>dashed</p>
        <mp-divider type="dashed" />
        <p>dotted</p>
        <mp-divider type="dotted" />
        <p>double · 3px</p>
        <mp-divider type="double" :thickness="3" />
      </div>
    </section>

    <section class="demo-comparison-case demo-comparison-case--3" data-comparison-scene="color">
      <h4>Color, Thickness &amp; Opacity</h4>
      <div>
        <p>Theme color</p>
        <mp-divider color="var(--mp-sys-color-action-primary)" />
        <p>Thickness · 3px</p>
        <mp-divider :thickness="3" />
        <p>Half opacity · 0.5</p>
        <mp-divider :thickness="3" :opacity="0.5" />
        <p>Zero opacity preserves spacing</p>
        <mp-divider :opacity="0" />
        <p>Hairline overrides thickness</p>
        <mp-divider hairline :thickness="4" />
      </div>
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
  .vertical-preview {
    display: flex;
    align-items: center;
    height: 96px;
  }
}
</style>
