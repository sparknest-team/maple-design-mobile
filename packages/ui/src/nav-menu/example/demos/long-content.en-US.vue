<script setup lang="ts">
import { ref } from 'vue'
import type { NavMenuKey, NavMenuOption } from '@maple-design/ui-vue'

const value = ref<NavMenuKey | null>(null)
const options: NavMenuOption[] = Array.from({ length: 40 }, (_, index) => ({ key: index, label: `Item ${index + 1}` }))
const conditions = Array.from({ length: 40 }, (_, index) => ({ value: index, label: `Conditions ${index + 1}` }))
const draft = ref<Array<string | number | boolean>>([])
const applied = ref<Array<string | number | boolean>>([])
function apply(close: () => void) {
  applied.value = [...draft.value]
  close()
}
function reset(close: () => void) {
  draft.value = []
  applied.value = []
  close()
}
</script>

<template>
  <div data-nav-long-demo>
    <mp-nav-menu>
      <mp-nav-menu-item v-model="value" label="Long list" :options="options" />
      <mp-nav-menu-item
        label="More conditions"
        popup-layout="full"
        :highlight="applied.length > 0"
        :hide-on-select="false"
      >
        <template #content="{ close }">
          <div style="height: 100%; display: flex; flex-direction: column; gap: 16px">
            <strong>Filters</strong>
            <div data-nav-filter-body style="flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain">
              <mp-checkbox-group v-model="draft" :options="conditions" orientation="vertical" />
            </div>
            <mp-space>
              <mp-button @click="reset(close)">Reset</mp-button>
              <mp-button @click="apply(close)">Apply conditions</mp-button>
            </mp-space>
          </div>
        </template>
      </mp-nav-menu-item>
    </mp-nav-menu>
    <p aria-live="polite">Selected list item: {{ value ?? 'Not selected' }}; Applied {{ applied.length }} items</p>
  </div>
</template>
