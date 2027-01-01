<script setup lang="ts">
import { ref } from 'vue'
import type { MapPoiKey, MapValue, MapProps } from '@maple-design/ui-vue'

const alias = {
  longitude: 'lng',
  latitude: 'lat',
  address: 'addr',
  name: 'poiName',
  province: 'prov',
} as const

const scope: MapPoiKey[] = ['longitude', 'latitude', 'address', 'name', 'province']

const geocoder: NonNullable<MapProps['geocoder']> = async (lng, lat) => ({
  name: '广州塔',
  address: `广东省广州市海珠区阅江西路222号 (${lng.toFixed(3)}, ${lat.toFixed(3)})`,
  province: '广东省',
  city: '广州市',
})

const record = ref<MapValue | null>({
  id: 'warehouse-01',
  lng: 113.3245,
  lat: 23.1065,
})
</script>

<template>
  <mp-space direction="column">
    <mp-map-select v-model="record" :field-names="alias" :fields="scope" :geocoder="geocoder" show-name clearable />
    <p>业务对象（保留非地图字段 id）：{{ JSON.stringify(record) }}</p>
  </mp-space>
</template>
