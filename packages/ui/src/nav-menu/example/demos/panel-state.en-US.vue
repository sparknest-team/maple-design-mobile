<script setup lang="ts">
import { ref } from 'vue'
import type { NavMenuInstance } from '@maple-design/ui-vue'

const menu = ref<NavMenuInstance>()
const unmountOnClose = ref(false)
const options = [
  { key: 0, label: 'Any' },
  { key: 'design', label: 'Design resources' },
]
</script>
<template>
  <mp-space direction="column" style="width: 100%">
    <mp-space>
      <span>Unmount on close</span>
      <mp-switch v-model="unmountOnClose" />
      <mp-button @click="menu?.close()">Close current panel</mp-button>
    </mp-space>
    <mp-nav-menu ref="menu" mode="horizontal">
      <mp-nav-menu-item label="Draft form" :unmount-on-close="unmountOnClose">
        <template #content="{ close }">
          <mp-space direction="column" style="width: 100%">
            <mp-input
              default-value=""
              placeholder="Enter text, close, then reopen to see the draft."
              aria-label="Panel draft"
            />
            <mp-button @click="close">Close and return to trigger</mp-button>
          </mp-space>
        </template>
      </mp-nav-menu-item>
      <mp-nav-menu-item label="Category" :options="options" />
    </mp-nav-menu>
    <p>
      The panel keeps its draft by default. Unmount on close to recreate it next time. Closing leaves applied filters
      unchanged.
    </p>
  </mp-space>
</template>
