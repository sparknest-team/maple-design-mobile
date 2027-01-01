<script setup lang="ts">
import { ref } from 'vue'
import type { MapValue, MapProps } from '@maple-design/ui-vue'

const MOCK_POIS = [
  {
    name: '杭州西湖风景名胜区',
    address: '浙江省杭州市西湖区龙井路1号',
    province: '浙江省',
    city: '杭州市',
    adcode: '330106',
    country: '中国',
    countryCode: 'CN',
    longitude: 120.15507,
    latitude: 30.274085,
  },
  {
    name: '上海虹桥枢纽中心',
    address: '上海市闵行区申虹路33号',
    province: '上海市',
    city: '上海市',
    adcode: '310112',
    country: '中国',
    countryCode: 'CN',
    longitude: 121.320408,
    latitude: 31.194066,
  },
  {
    name: '深圳南山科技园',
    address: '广东省深圳市南山区科苑路15号',
    province: '广东省',
    city: '深圳市',
    adcode: '440305',
    country: '中国',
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
      name: '自定义坐标点',
      address: `东经 ${lng.toFixed(4)}，北纬 ${lat.toFixed(4)}`,
      province: '北京市',
      city: '北京市',
      country: '中国',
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
      placeholder="点击打开底部抽屉选点（可搜索 西湖 / 虹桥 / 深圳）"
    />
    <p>已选模型：{{ value ? JSON.stringify(value) : 'null' }}</p>
  </mp-space>
</template>
