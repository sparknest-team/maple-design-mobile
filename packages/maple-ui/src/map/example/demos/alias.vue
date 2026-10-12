<template>
  <div>
    <var-cell>业务字段映射为 lng / lat / poiName / addr</var-cell>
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
const scope = ref(['longitude', 'latitude', 'address', 'name'])
</script>
<style scoped>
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
