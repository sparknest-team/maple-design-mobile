<template>
  <div>
    <p class="demo-label">&</p>
    <MapSelect
      v-model="value"
      vendor="amap"
      :geocoder="{ handler: geocoderHandler }"
      clearable
      @init="onEvent('init', $event)"
      @change="onEvent('change', $event)"
      @geocoding="onEvent('geocoding')"
      @geocoded="onEvent('geocoded')"
      @clear="onEvent('clear')"
    />
    <div class="event-log">
      <div v-for="(item, i) in logs.slice().reverse()" :key="i" class="event-item">
        <span class="event-time">{{ item.time }}</span>
        <span class="event-name">{{ item.name }}</span>
      </div>
      <div v-if="!logs.length" class="event-empty">暂无事件，打开弹层试试</div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import MapSelect from '../../map-select'
import { createAmapGeocoderHandler } from './common'

const geocoderHandler = createAmapGeocoderHandler()
const value = ref<any>()
const logs = ref<{ time: string; name: string }[]>([])

function onEvent(name: string, ...args: any[]) {
  logs.value.push({
    time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
    name,
  })
  if (logs.value.length > 20) {
    logs.value = logs.value.slice(-20)
  }
}
</script>
<style scoped>
.demo-label {
  font-size: 13px;
  color: #4e5969;
  margin: 0 0 8px;
}
.event-log {
  margin-top: 12px;
  max-height: 180px;
  overflow-y: auto;
  border: 1px solid #e5e6eb;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 12px;
  font-family: monospace;
}
.event-item {
  display: flex;
  gap: 12px;
  padding: 2px 0;
}
.event-time {
  color: #86909c;
}
.event-name {
  color: #165dff;
  min-width: 80px;
}
.event-empty {
  color: #86909c;
}
</style>
