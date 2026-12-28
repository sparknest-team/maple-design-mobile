<script setup>
import '../../utilities/style/index.less'

const status = ['primary', 'success', 'warning', 'danger', 'info']
const contentRoles = [
  'content-primary',
  'content-secondary',
  'content-tertiary',
  'content-decorative',
  'content-disabled',
]
const fillRoles = ['surface-muted', 'fill-subtle', 'fill-default', 'fill-strong']
const borderRoles = ['border-subtle', 'border-default', 'border-emphasis', 'border-strong']
const surfaceRoles = ['surface-page', 'surface-default', 'surface-raised', 'surface-elevated', 'surface-overlay']
</script>

<template>
  <div class="color-demo">
    <div class="section-title mp-content-primary">Status</div>
    <div class="demo-row">
      <div v-for="name in status" :key="name" class="demo-chip" :class="[`mp-${name}`, `mp-bg-${name}`]">
        mp-{{ name }}
      </div>
    </div>

    <div class="section-title mp-content-primary">Content</div>
    <div class="demo-row">
      <div v-for="role in contentRoles" :key="role" :class="`mp-${role}`">mp-{{ role }}</div>
    </div>

    <div class="section-title mp-content-primary">Fill</div>
    <div class="demo-row">
      <div v-for="role in fillRoles" :key="role" class="demo-chip mp-content-primary" :class="`mp-${role}`">
        mp-{{ role }}
      </div>
    </div>

    <div class="section-title mp-content-primary">Border</div>
    <div class="demo-row">
      <div
        v-for="role in borderRoles"
        :key="role"
        class="demo-chip demo-border-2 mp-content-primary"
        :class="`mp-${role}`"
      >
        mp-{{ role }}
      </div>
    </div>

    <div class="section-title mp-content-primary">Surface</div>
    <div class="demo-row">
      <div
        v-for="role in surfaceRoles"
        :key="role"
        class="demo-chip demo-border-1 mp-content-primary mp-border-default"
        :class="`mp-${role}`"
      >
        mp-{{ role }}
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.color-demo {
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
.demo-chip {
  padding: 4px 10px;
  border-radius: 4px;
}
.demo-border-1 {
  border-width: 1px;
  border-style: solid;
}
.demo-border-2 {
  border-width: 2px;
  border-style: solid;
}
</style>
