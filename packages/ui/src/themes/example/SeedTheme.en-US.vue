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
  <section class="seed-theme-demo" aria-label="Dynamic seed theme">
    <mp-space direction="column" fill :size="12">
      <mp-radio-group v-model="presetKey" orientation="horizontal" aria-label="Seed palette">
        <mp-radio value="indigo">Indigo</mp-radio>
        <mp-radio value="rose">Rose</mp-radio>
        <mp-radio value="dual">Lime + Violet</mp-radio>
      </mp-radio-group>
      <mp-space wrap align="center" :size="12">
        <mp-radio-group v-model="radius" variant="enclosed" size="sm" aria-label="Corner preset">
          <mp-radio value="sm">sm</mp-radio>
          <mp-radio value="md">md</mp-radio>
          <mp-radio value="lg">lg</mp-radio>
          <mp-radio value="pill">pill</mp-radio>
        </mp-radio-group>
        <mp-checkbox v-model="dark">Dark mode</mp-checkbox>
      </mp-space>

      <mp-theme-provider :theme="seedTheme" tag="div" class="seed-theme-demo__card">
        <div class="seed-theme-demo__title">Themes.fromSeed dynamic preview</div>
        <p class="seed-theme-demo__desc">
          Automatically derives 10-step OKLCH ramps, selection surfaces, and accessible contrast ink on solid primary
          buttons.
        </p>
        <mp-space wrap align="center" :size="10">
          <mp-button status="primary">Primary action</mp-button>
          <mp-button status="primary" variant="tonal">Tonal action</mp-button>
          <mp-checkbox v-model="checked">Accent</mp-checkbox>
          <mp-switch v-model="enabled" aria-label="Switch preview" />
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
