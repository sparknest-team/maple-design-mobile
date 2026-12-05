<script setup lang="ts">
const presets = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="size">
      <h4>间距与缩进</h4>
      <div>
        <div v-for="size in presets" :key="size">
          <code>inset="{{ size }}" spacing="{{ size }}"</code>
          <mp-divider :inset="size" :spacing="size" />
        </div>
        <p>数值 · inset=24, spacing=16</p>
        <mp-divider :inset="24" :spacing="16" />
        <p>CSS 长度 · inset=2rem</p>
        <mp-divider inset="2rem" />
        <p>非对称 · inset=[8, 32], spacing=[12, 24]</p>
        <mp-divider :inset="[8, 32]" :spacing="[12, 24]" />
        <p>竖直 · inset=[8, 24], spacing=[12, 20]</p>
        <div class="vertical-preview">
          <span>之前</span>
          <mp-divider orientation="vertical" :inset="[8, 24]" :spacing="[12, 20]" />
          <span>之后</span>
        </div>
      </div>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="type">
      <h4>线型</h4>
      <div>
        <p>实线</p>
        <mp-divider />
        <p>虚线</p>
        <mp-divider type="dashed" />
        <p>点线</p>
        <mp-divider type="dotted" />
        <p>双线 · 3px</p>
        <mp-divider type="double" :thickness="3" />
      </div>
    </section>

    <section class="demo-comparison-case demo-comparison-case--3" data-comparison-scene="color">
      <h4>颜色、线宽与透明度</h4>
      <div>
        <p>主题色</p>
        <mp-divider color="var(--mp-sys-color-action-primary)" />
        <p>线宽 · 3px</p>
        <mp-divider :thickness="3" />
        <p>半透明 · 0.5</p>
        <mp-divider :thickness="3" :opacity="0.5" />
        <p>隐藏线条，保留间距</p>
        <mp-divider :opacity="0" />
        <p>细线优先</p>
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
