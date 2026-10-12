<template>
  <div>
    <p class="demo-label">&</p>
    <MapSelect
      v-model="value"
      vendor="amap"
      :geocoder="{ handler: geocoderHandler }"
      :valueKeyAlias="alias"
      :valueKeyScope="scope"
      clearable
    />
    <div class="alias-output">
      {{ value ? JSON.stringify(value, null, 2) : '（选择地点后显示映射值）' }}
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import MapSelect from '../../map-select'
import { createAmapGeocoderHandler } from './common'

const geocoderHandler = createAmapGeocoderHandler()
const value = ref<any>()
const alias = ref({
  longitude: 'lng',
  latitude: 'lat',
  address: 'addr',
  name: 'poiName',
})
const scope = ref<any>(['longitude', 'latitude', 'address', 'name'])
</script>
<style scoped>
.demo-label {
  font-size: 13px;
  color: #4e5969;
  margin: 0 0 8px;
}
.alias-output {
  margin-top: 12px;
  padding: 12px;
  background: #f5f6f7;
  border-radius: 8px;
  font-size: 12px;
  font-family: monospace;
  min-height: 40px;
  white-space: pre-wrap;
}
</style>
