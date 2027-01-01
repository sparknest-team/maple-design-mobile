<script setup lang="ts">
import { computed, ref } from 'vue'
import { Themes, type ThemeSeed } from '@maple-design/ui-vue'

const seeds = {
  indigo: { primary: '#6366f1', accent: undefined },
  rose: { primary: '#e11d48', accent: undefined },
  dual: { primary: '#eaff68', accent: '#7c3aed' },
} as const

const presetKey = ref<keyof typeof seeds>('indigo')
const radius = ref<Extract<ThemeSeed['radius'], string>>('lg')
const dark = ref(false)
const checked = ref(true)
const enabled = ref(true)

const seedTheme = computed(() => {
  const current = seeds[presetKey.value]
  return Themes.fromSeed({
    primary: current.primary,
    accent: current.accent,
    mode: dark.value ? 'dark' : 'light',
    radius: radius.value,
  })
})
</script>

<template>
  <section class="seed-theme-demo" aria-label="动态种子主题">
    <mp-space direction="column" fill :size="12">
      <mp-radio-group v-model="presetKey" orientation="horizontal" aria-label="种子配色">
        <mp-radio value="indigo">靛蓝</mp-radio>
        <mp-radio value="rose">玫红</mp-radio>
        <mp-radio value="dual">亮黄双色</mp-radio>
      </mp-radio-group>
      <mp-space wrap align="center" :size="12">
        <mp-radio-group v-model="radius" variant="enclosed" size="sm" aria-label="圆角档位">
          <mp-radio value="sm">sm</mp-radio>
          <mp-radio value="md">md</mp-radio>
          <mp-radio value="lg">lg</mp-radio>
          <mp-radio value="pill">pill</mp-radio>
        </mp-radio-group>
        <mp-checkbox v-model="dark">暗色模式</mp-checkbox>
      </mp-space>

      <mp-theme-provider :theme="seedTheme" tag="div" class="seed-theme-demo__card">
        <div class="seed-theme-demo__title">Themes.fromSeed 动态种子预览</div>
        <p class="seed-theme-demo__desc">
          自动推导 OKLCH 10 阶色板、选中表面与实心按钮自动反差文字色（亮黄主色自动切深色字）。
        </p>
        <mp-space wrap align="center" :size="10">
          <mp-button status="primary">主行动按钮</mp-button>
          <mp-button status="primary" variant="tonal">柔和填充</mp-button>
          <mp-checkbox v-model="checked">选中强调</mp-checkbox>
          <mp-switch v-model="enabled" aria-label="开关预览" />
        </mp-space>
      </mp-theme-provider>
    </mp-space>
  </section>
</template>

<style scoped>
.seed-theme-demo__card {
  padding: 16px;
  border-radius: var(--mp-sys-radius-md);
  color: var(--mp-sys-color-content-primary);
  background: var(--mp-sys-color-surface-page);
  border: 1px solid var(--mp-sys-color-border-default);
}

.seed-theme-demo__title {
  margin-bottom: 6px;
  font-weight: 600;
  color: var(--mp-sys-color-content-primary);
}

.seed-theme-demo__desc {
  margin: 0 0 12px;
  font-size: 13px;
  color: var(--mp-sys-color-content-secondary);
}
</style>
