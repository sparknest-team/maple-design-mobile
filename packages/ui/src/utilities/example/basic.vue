<script setup>
import '../style/index.less'

const statusColors = ['primary', 'success', 'warning', 'danger', 'info']
const contentRoles = [
  'content-primary',
  'content-secondary',
  'content-tertiary',
  'content-decorative',
  'content-disabled',
]
const fillRoles = ['surface-muted', 'fill-subtle', 'fill-default', 'fill-strong']
const surfaceRoles = ['surface-page', 'surface-default', 'surface-raised', 'surface-overlay']
const spaceSamples = [
  { cls: 'demo-mt-16 demo-px-8', label: 'mp-mt-16 mp-px-8' },
  { cls: 'demo-p-16', label: 'mp-p-16' },
  { cls: 'demo-mx-24 demo-my-8', label: 'mp-mx-24 mp-my-8' },
]
</script>

<template>
  <div class="utilities-demo">
    <div class="section-title mp-content-primary">Status</div>
    <div class="demo-row">
      <div v-for="name in statusColors" :key="name" class="demo-chip" :class="[`mp-${name}`, `mp-bg-${name}`]">
        mp-{{ name }}
      </div>
    </div>

    <div class="section-title mp-content-primary">Content</div>
    <div class="demo-row">
      <div v-for="role in contentRoles" :key="role" :class="`mp-${role}`">mp-{{ role }}</div>
    </div>

    <div class="section-title mp-content-primary">Fill & Muted Surface</div>
    <div class="demo-row">
      <div v-for="role in fillRoles" :key="role" class="demo-chip mp-content-primary" :class="`mp-${role}`">
        mp-{{ role }}
      </div>
    </div>

    <div class="section-title mp-content-primary">Surface & Border</div>
    <div class="demo-row">
      <div
        v-for="role in surfaceRoles"
        :key="role"
        class="demo-chip demo-bordered mp-content-primary mp-border-default"
        :class="`mp-${role}`"
      >
        mp-{{ role }}
      </div>
    </div>

    <div class="section-title mp-content-primary">Spacing (UnoCSS / Tailwind Preset)</div>
    <div class="demo-stage mp-fill-subtle">
      <div
        v-for="item in spaceSamples"
        :key="item.label"
        class="demo-space-box mp-bg-primary mp-primary"
        :class="item.cls"
      >
        {{ item.label }}
      </div>
    </div>

    <div class="section-title mp-content-primary">Flex (UnoCSS / Tailwind Preset)</div>
    <div class="demo-flex-between mp-surface-muted">
      <span class="mp-content-primary">start</span>
      <span class="mp-content-tertiary">space-between</span>
      <span class="mp-primary">end</span>
    </div>

    <div class="section-title mp-content-primary">Rounded (UnoCSS / Tailwind Preset)</div>
    <div class="demo-col">
      <div class="demo-round-box demo-rounded-sm mp-fill-subtle mp-content-primary">mp-rounded-sm</div>
      <div class="demo-round-box demo-rounded-md mp-fill-subtle mp-content-primary">mp-rounded-md</div>
      <div class="demo-round-box demo-rounded-lg mp-fill-subtle mp-content-primary">mp-rounded-lg</div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.utilities-demo {
  padding: 16px;
  font-size: 13px;
}
.section-title {
  margin: 20px 0 8px;
  font-weight: 600;
  &:first-child {
    margin-top: 0;
  }
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-chip {
  padding: 4px 10px;
  border-radius: 4px;
}
.demo-bordered {
  border-width: 1px;
  border-style: solid;
}
.demo-stage {
  padding: 8px;
  border-radius: 6px;
}
.demo-space-box {
  border-radius: 4px;
}
.demo-mt-16 {
  margin-top: 16px;
}
.demo-px-8 {
  padding-inline: 8px;
}
.demo-p-16 {
  padding: 16px;
}
.demo-mx-24 {
  margin-inline: 24px;
}
.demo-my-8 {
  margin-block: 8px;
}
.demo-flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  border-radius: 6px;
}
.demo-round-box {
  padding: 8px 16px;
}
.demo-rounded-sm {
  border-radius: 2px;
}
.demo-rounded-md {
  border-radius: 4px;
}
.demo-rounded-lg {
  border-radius: 8px;
}
</style>
