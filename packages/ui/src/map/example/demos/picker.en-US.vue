<script setup lang="ts">
import { ref } from 'vue'
import type { MapValue, MapProps } from '@maple-design/ui-vue'

const MOCK_POIS = [
  {
    name: 'West Lake Scenic Area',
    address: '1 Longjing Road, Xihu District, Hangzhou',
    province: 'Zhejiang',
    city: 'Hangzhou',
    adcode: '330106',
    country: 'China',
    countryCode: 'CN',
    longitude: 120.15507,
    latitude: 30.274085,
  },
  {
    name: 'Hongqiao Hub Center',
    address: '33 Shenhong Road, Minhang District, Shanghai',
    province: 'Shanghai',
    city: 'Shanghai',
    adcode: '310112',
    country: 'China',
    countryCode: 'CN',
    longitude: 121.320408,
    latitude: 31.194066,
  },
  {
    name: 'Nanshan Science Park',
    address: '15 Keyuan Road, Nanshan District, Shenzhen',
    province: 'Guangdong',
    city: 'Shenzhen',
    adcode: '440305',
    country: 'China',
    countryCode: 'CN',
    longitude: 113.94678,
    latitude: 22.54286,
  },
]

const searchPlaces: NonNullable<MapProps['search']> = async (query, { signal }) => {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, 120)
    signal.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
  const keyword = query.toLowerCase()
  return MOCK_POIS.filter(
    (item) => item.name.toLowerCase().includes(keyword) || item.address.toLowerCase().includes(keyword),
  )
}

const reverseGeocode: NonNullable<MapProps['geocoder']> = async (lng, lat) => {
  const matched = MOCK_POIS.find(
    (item) => Math.abs(item.longitude - lng) < 0.01 && Math.abs(item.latitude - lat) < 0.01,
  )
  return (
    matched ?? {
      name: 'Custom Coordinate',
      address: `Lng ${lng.toFixed(4)}, Lat ${lat.toFixed(4)}`,
      province: 'Beijing',
      city: 'Beijing',
      country: 'China',
      countryCode: 'CN',
    }
  )
}

const value = ref<MapValue | null>({
  longitude: 120.15507,
  latitude: 30.274085,
})
</script>

<template>
  <mp-space direction="column">
    <mp-map-select
      v-model="value"
      :search="searchPlaces"
      :geocoder="reverseGeocode"
      show-name
      show-edit-button
      clearable
      placeholder="Open bottom sheet to pick a place (search West Lake / Hongqiao / Nanshan)"
    />
    <p>Committed value: {{ value ? JSON.stringify(value) : 'null' }}</p>
  </mp-space>
</template>
