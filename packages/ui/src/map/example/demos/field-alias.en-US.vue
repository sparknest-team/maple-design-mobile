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
  name: 'Canton Tower',
  address: `222 Yuejiang West Road, Haizhu District, Guangzhou (${lng.toFixed(3)}, ${lat.toFixed(3)})`,
  province: 'Guangdong',
  city: 'Guangzhou',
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
    <p>Business record (retains non-map id field): {{ JSON.stringify(record) }}</p>
  </mp-space>
</template>
