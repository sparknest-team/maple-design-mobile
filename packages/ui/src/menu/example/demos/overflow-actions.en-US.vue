<script setup lang="ts">
import { computed } from 'vue'
import { IconMore } from '@maple-design/icons-vue'

const actionOptions = computed(() => [
  { label: 'Edit', value: 'edit' },
  { label: 'Copy', value: 'copy' },
  { type: 'divider' },
  { label: 'Remove', value: 'delete' },
])
</script>

<template>
  <mp-menu :options="actionOptions">
    <mp-button variant="tonal" :elevation="false" aria-label="More actions"
      ><template #icon>
        <mp-icon><IconMore /></mp-icon></template
    ></mp-button>
  </mp-menu>
</template>

<style>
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
</style>
