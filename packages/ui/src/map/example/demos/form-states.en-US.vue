<script setup lang="ts">
import { ref } from 'vue'
import type { MapValue } from '@maple-design/ui-vue'

const variant = ref<'outline' | 'filled' | 'standard'>('outline')
const place = ref<MapValue | null>({
  longitude: 121.4737,
  latitude: 31.2304,
  name: 'Shanghai R&D Center',
  address: '200 Renmin Avenue, Huangpu District, Shanghai',
})
</script>

<template>
  <mp-space direction="column">
    <mp-radio-group
      v-model="variant"
      :options="[
        { label: 'outline', value: 'outline' },
        { label: 'filled', value: 'filled' },
        { label: 'standard', value: 'standard' },
      ]"
    />
    <mp-map-select v-model="place" edit-mode="direct" :variant="variant" show-name clearable :empty-value="null" />
    <mp-map-select :model-value="place" edit-mode="direct" :variant="variant" readonly />
    <mp-map-select :model-value="place" edit-mode="direct" :variant="variant" disabled />
    <mp-map-select :model-value="place" read-pretty show-name>
      <template #read="{ text, coordinates }">
        <span>{{ text }}{{ coordinates ? ` [${coordinates[0]}, ${coordinates[1]}]` : '' }}</span>
      </template>
    </mp-map-select>
  </mp-space>
</template>
