<template>
  <div>
    <p class="demo-label">&</p>
    <div class="form-row">
      <span class="form-label">禁用：</span>
      <MapSelect v-model="disabledValue" vendor="amap" disabled />
    </div>
    <div class="form-row">
      <span class="form-label">可清空+70vh：</span>
      <MapSelect
        v-model="normalValue"
        vendor="amap"
        :geocoder="{ handler: geocoderHandler }"
        clearable
        :mapStyle="{ height: '70vh' }"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import MapSelect from '../../map-select'
import { createAmapGeocoderHandler } from './common'

const geocoderHandler = createAmapGeocoderHandler()
const disabledValue = ref<any>()
const normalValue = ref<any>()

onMounted(() => {
  setTimeout(() => {
    disabledValue.value = { longitude: 116.3976, latitude: 39.9089, address: '北京市东城区' }
    normalValue.value = { longitude: 120.15507, latitude: 30.274085, address: '杭州市西湖区' }
  }, 2000)
})
</script>
<style scoped>
.demo-label {
  font-size: 13px;
  color: #4e5969;
  margin: 0 0 8px;
}
.form-row {
  margin-bottom: 16px;
}
.form-label {
  display: block;
  font-size: 13px;
  color: #4e5969;
  margin-bottom: 8px;
}
</style>
