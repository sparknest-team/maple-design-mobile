<script setup lang="ts">
import { ref } from 'vue'

const direction = ref<'row' | 'column'>('row')
const gap = ref(8)
const wrap = ref(false)
const count = ref(3)
</script>

<template>
  <div>
    <mp-space wrap :size="8">
      <mp-button @click="direction = direction === 'row' ? 'column' : 'row'">切换方向</mp-button>
      <mp-button @click="gap = gap === 8 ? 24 : 8">切换间距</mp-button>
      <mp-button @click="wrap = !wrap">切换换行</mp-button>
      <mp-button :disabled="count >= 6" @click="count++">添加一项</mp-button>
      <mp-button :disabled="count <= 1" @click="count--">删除一项</mp-button>
    </mp-space>
    <p aria-live="polite">{{ direction }} / 列距 {{ gap }} / 换行 {{ wrap }} / 项数 {{ count }}</p>
    <div style="max-width: 100%; overflow: auto">
      <mp-space
        data-demo-layout
        :direction="direction"
        :size="[8, gap]"
        :wrap="wrap"
        style="width: 260px; max-width: 100%"
      >
        <div
          v-for="item in count"
          :key="item"
          style="width: 72px; padding: 8px; box-sizing: border-box; border: 1px solid currentColor"
        >
          Item {{ item }}
        </div>
      </mp-space>
    </div>
  </div>
</template>
