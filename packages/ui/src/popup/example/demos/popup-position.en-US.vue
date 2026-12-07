<script setup>
import { reactive, toRefs } from 'vue'

const values = reactive({
  center: false,
  top: false,
  bottom: false,
  left: false,
  right: false,
  overlayClass: false,
  overlayStyle: false,
  event: false,
})
const { center, top, bottom, left, right, overlayClass, overlayStyle, event } = toRefs(values)
</script>

<template>
  <mp-space direction="column" :size="['3vmin', '4vmin']">
    <mp-button status="primary" block @click="center = true">Open in center</mp-button>
    <mp-button status="primary" block @click="bottom = true">Open below</mp-button>
    <mp-button status="primary" block @click="top = true">Open above</mp-button>
    <mp-button status="primary" block @click="left = true">Open on the left</mp-button>
    <mp-button status="primary" block @click="right = true">Open on the right</mp-button>
  </mp-space>

  <mp-popup v-model:open="center">
    <div class="block">
      Blue brushstrokes fade across the porcelain, Peonies decorate the vase, Incense drifts past the window, The brush
      pauses halfway across the paper.
    </div>
  </mp-popup>
  <mp-popup v-model:open="bottom" placement="bottom">
    <div class="block">
      Blue brushstrokes fade across the porcelain, Peonies decorate the vase, Incense drifts past the window, The brush
      pauses halfway across the paper.
    </div>
  </mp-popup>
  <mp-popup v-model:open="top" placement="top">
    <div class="block">
      Blue brushstrokes fade across the porcelain, Peonies decorate the vase, Incense drifts past the window, The brush
      pauses halfway across the paper.
    </div>
  </mp-popup>
  <mp-popup v-model:open="left" placement="left">
    <div class="block">
      Blue brushstrokes fade across the porcelain, Peonies decorate the vase, Incense drifts past the window, The brush
      pauses halfway across the paper.
    </div>
  </mp-popup>
  <mp-popup v-model:open="right" placement="right">
    <div class="block">
      Blue brushstrokes fade across the porcelain, Peonies decorate the vase, Incense drifts past the window, The brush
      pauses halfway across the paper.
    </div>
  </mp-popup>
</template>

<style>
.custom-overlay {
  background: rgba(0, 0, 0, 0.3);
}
</style>

<style lang="less" scoped>
.block {
  padding: 24px;
  width: 280px;
}
</style>
