<script setup>
import '@maple-design/ui-vue/utilities/style'
import { computed, onMounted, onUnmounted, ref } from 'vue'

const width = ref(typeof window !== 'undefined' ? window.innerWidth : 0)
const onResize = () => {
  width.value = window.innerWidth
}
onMounted(() => {
  width.value = window.innerWidth
  window.addEventListener('resize', onResize)
})
onUnmounted(() => window.removeEventListener('resize', onResize))

const active = computed(() => {
  const w = width.value
  if (w >= 1920) {
    return 'xl'
  }
  if (w >= 1200) {
    return 'lg'
  }
  if (w >= 992) {
    return 'md'
  }
  if (w >= 768) {
    return 'sm'
  }
  return 'base'
})

const bgItems = [
  {
    cls: 'mp-bg-body',
    style: { background: 'var(--mp-sys-color-surface-page)', color: 'var(--mp-sys-color-content-primary)' },
  },
  { cls: 'mp-bg-primary', style: { background: 'var(--mp-sys-color-action-primary)', color: '#fff' } },
  { cls: 'mp-bg-info', style: { background: 'var(--mp-sys-color-status-info)', color: '#fff' } },
  { cls: 'mp-bg-success', style: { background: 'var(--mp-sys-color-status-success)', color: '#fff' } },
  { cls: 'mp-bg-warning', style: { background: 'var(--mp-sys-color-status-warning)', color: '#fff' } },
  { cls: 'mp-bg-danger', style: { background: 'var(--mp-sys-color-status-danger)', color: '#fff' } },
]

const fonts = [
  { className: 'mp-text-xs', size: 'var(--mp-font-size-xs)' },
  { className: 'mp-text-sm', size: 'var(--mp-font-size-sm)' },
  { className: 'mp-text-md', size: 'var(--mp-font-size-md)' },
  { className: 'mp-text-lg', size: 'var(--mp-font-size-lg)' },
]
</script>

<template>
  <div class="demo mp-px-16 mp-py-16">
    <div class="starter-card">
      <div class="starter-title">First standalone card</div>
      <div class="starter-description">Combine utility classes to lay out the example.</div>
      <div class="starter-row">
        <code>mp-flex mp-items-center mp-gap-8</code>
        <span class="starter-status">Success</span>
      </div>
      <mp-button :ripple="false" class="starter-button">mp-bg-primary · hover:mp-opacity-80</mp-button>
    </div>

    <div class="mp-content-tertiary mp-mb-4">Preset color (equivalent preview)</div>
    <div class="swatches">
      <div v-for="item in bgItems" :key="item.cls" class="swatch" :style="item.style">
        {{ item.cls }}
      </div>
    </div>

    <div class="mp-content-tertiary mp-mt-24 mp-mb-4">Preset font size</div>
    <div v-for="f in fonts" :key="f.className" class="font-line" :style="{ fontSize: f.size }">
      <code>{{ f.className }}</code>
    </div>

    <div class="mp-content-tertiary mp-mt-24 mp-mb-4">Numeric spacing · 1 = 1px</div>
    <div class="spacing-list">
      <div class="spacing-row">
        <code>mp-p-4 · 4px</code>
        <div class="spacing-stage"><div class="spacing-box mp-p-4">Content</div></div>
      </div>
      <div class="spacing-row">
        <code>mp-p-8 · 8px</code>
        <div class="spacing-stage"><div class="spacing-box mp-p-8">Content</div></div>
      </div>
      <div class="spacing-row">
        <code>mp-p-16 · 16px</code>
        <div class="spacing-stage"><div class="spacing-box mp-p-16">Content</div></div>
      </div>
      <div class="spacing-row">
        <code>mp-px-24 mp-py-8 · 24px / 8px</code>
        <div class="spacing-stage"><div class="spacing-box mp-px-24 mp-py-8">Content</div></div>
      </div>
    </div>

    <div class="mp-content-tertiary mp-mt-24 mp-mb-4">Breakpoint · Active {{ active }}</div>
    <div class="banner">mp-bg-primary · sm:info · md:warning · lg:danger · xl:success</div>

    <div class="mp-content-tertiary mp-mt-24 mp-mb-4">Group</div>
    <div class="combo">
      <span class="text-primary">mp-text-primary</span>
      <div class="combo-box">mp-text-md + mp-bg-primary</div>
    </div>
  </div>
</template>

<style lang="less">
.demo {
  font-size: 13px;
}

.starter-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  padding: 16px;
  border: 1px solid var(--mp-sys-color-border-default);
  border-radius: 8px;
  background: var(--mp-sys-color-surface-page);
}

.starter-title {
  color: var(--mp-sys-color-content-primary);
  font-size: var(--mp-font-size-lg);
  font-weight: 600;
}

.starter-description {
  color: var(--mp-sys-color-content-tertiary);
}

.starter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px;
  border-radius: 6px;
  background: var(--mp-sys-color-fill-subtle);

  code {
    color: var(--mp-sys-color-content-secondary);
    font-size: 11px;
  }
}

.starter-status {
  color: var(--mp-sys-color-status-success);
}

.starter-button {
  padding: 8px 16px;
  border: 0;
  border-radius: 6px;
  color: #fff;
  background: var(--mp-sys-color-action-primary);
  transition: opacity 0.2s;

  &:active {
    opacity: 0.8;
  }
}

.swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.swatch {
  min-width: 96px;
  padding: 8px;
  border-radius: 4px;
  text-align: center;
  font-size: 11px;
  border: 1px solid var(--mp-sys-color-border-default);
}

.font-line {
  color: var(--mp-sys-color-content-primary);
  margin-bottom: 4px;

  code {
    font-size: 11px;
    color: var(--mp-sys-color-content-tertiary);
  }
}

.spacing-list {
  display: grid;
  gap: 12px;
}

.spacing-row {
  display: grid;
  grid-template-columns: minmax(190px, 1fr) 2fr;
  align-items: center;
  gap: 12px;
}

.spacing-stage {
  background: var(--mp-sys-color-fill-subtle);
  border-radius: 4px;
}

.spacing-box {
  width: fit-content;
  color: #fff;
  background: var(--mp-sys-color-action-primary);
}

/* Tailwind Generate. */
.mp-p-4 {
  padding: 4px;
}
.mp-p-8 {
  padding: 8px;
}
.mp-p-16 {
  padding: 16px;
}
.mp-px-24 {
  padding-right: 24px;
  padding-left: 24px;
}
.mp-py-8 {
  padding-top: 8px;
  padding-bottom: 8px;
}

@media (max-width: 480px) {
  .spacing-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}

.banner {
  padding: 12px;
  border-radius: 4px;
  color: #fff;
  background: var(--mp-sys-color-action-primary);

  @media (min-width: 768px) {
    background: var(--mp-sys-color-status-info);
  }
  @media (min-width: 992px) {
    background: var(--mp-sys-color-status-warning);
  }
  @media (min-width: 1200px) {
    background: var(--mp-sys-color-status-danger);
  }
  @media (min-width: 1920px) {
    background: var(--mp-sys-color-status-success);
  }
}

.combo {
  padding: 12px;
  border-radius: 8px;
  background: var(--mp-sys-color-surface-page);
  border: 1px solid var(--mp-sys-color-border-default);
}

.text-primary {
  color: var(--mp-sys-color-content-primary);
}

.combo-box {
  margin-top: 8px;
  padding: 10px;
  border-radius: 4px;
  color: #fff;
  background: var(--mp-sys-color-action-primary);
  font-size: var(--mp-font-size-md);
}

.mp-px-16 {
  padding-inline: 16px;
}
.mp-py-16 {
  padding-block: 16px;
}
.mp-mb-4 {
  margin-bottom: 4px;
}
.mp-mt-24 {
  margin-top: 24px;
}
</style>
