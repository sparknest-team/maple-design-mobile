<script setup lang="ts">
import { computed, proxyRefs as demoProxyRefs, h } from 'vue'

const scene1 = demoProxyRefs(
  (() => {
    const groupOptions = computed(() => [
      {
        type: 'group',
        label: 'File actions',
        children: [
          { label: 'Create', value: 'new' },
          { label: 'Open', value: 'open' },
        ],
      },
      {
        type: 'group',
        label: 'Edit actions',
        children: [
          { label: 'Copy', value: 'copy' },
          { label: 'Paste', value: 'paste' },
        ],
      },
    ])
    return { groupOptions }
  })(),
)

const scene2 = demoProxyRefs(
  (() => {
    const submenuOptions = computed(() => [
      { label: 'Home', value: 'home' },
      {
        label: 'Product',
        children: [
          { label: 'Product overview', value: 'overview' },
          {
            label: 'Solutions',
            children: [
              { label: 'Enterprise', value: 'enterprise' },
              { label: 'Team plan', value: 'team' },
            ],
          },
        ],
      },
      { label: 'About us', value: 'about' },
    ])
    return { submenuOptions }
  })(),
)

const scene3 = demoProxyRefs(
  (() => {
    const inlineIcon = (text: string) => h('span', { 'aria-hidden': 'true' }, text)

    const contentOptions = computed(() => [
      { label: 'Edit', value: 'edit', icon: inlineIcon('✎'), extra: '⌘ E' },
      {
        label: ({ active }: { active: boolean }) => h('strong', active ? 'Selected Copy' : 'Copy'),
        value: 'copy',
        icon: inlineIcon('⧉'),
        extra: '⌘ C',
      },
      { label: 'Remove', value: 'delete', icon: inlineIcon('⌫'), extra: '⌫', disabled: true },
    ])
    return { inlineIcon, contentOptions }
  })(),
)
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="group">
      <h4>Option Group</h4>
      <mp-menu :options="scene1.groupOptions">
        <mp-button>group</mp-button>
      </mp-menu>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="submenu">
      <h4>Submenu</h4>
      <mp-menu :options="scene2.submenuOptions">
        <mp-button>submenu</mp-button>
      </mp-menu>
    </section>

    <section class="demo-comparison-case demo-comparison-case--3" data-comparison-scene="option-content">
      <h4>Custom Option Content</h4>
      <mp-menu :options="scene3.contentOptions">
        <mp-button>option content</mp-button>
      </mp-menu>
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
  .menu-example-area {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 160px;
    background-color: var(--mp-sys-color-fill-subtle);
  }

  .menu-example-footer {
    padding: 8px 12px;
  }
}
.demo-comparison-case--2 {
  .menu-example-area {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 160px;
    background-color: var(--mp-sys-color-fill-subtle);
  }

  .menu-example-footer {
    padding: 8px 12px;
  }
}
.demo-comparison-case--3 {
  .menu-example-area {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 160px;
    background-color: var(--mp-sys-color-fill-subtle);
  }

  .menu-example-footer {
    padding: 8px 12px;
  }
}
</style>
