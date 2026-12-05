<script setup lang="ts">
import { ref } from 'vue'
import type { DatePopupOptions } from '@maple-design/ui-vue'

const open = ref(false)
const popupOptions: DatePopupOptions = { placement: 'top-start', popupTranslate: [0, -8], popupContainer: false }
</script>
<template>
  <mp-space direction="column" fill>
    <mp-button @click="open = !open">{{ open ? 'Close panel' : 'Open panel' }}</mp-button>
    <mp-date v-model:open="open" edit-mode="direct" :popup-props="popupOptions" aria-label="Popup placement" />
    <p role="status">Top level open: {{ open }}; Nested settings: open upwards with an offset.</p>
  </mp-space>
</template>
