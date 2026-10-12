<template>
  <div>
    <var-cell>点击输入框打开底部弹层选点</var-cell>
    <MapSelect
      v-model="value"
      vendor="amap"
      :geocoder="{ handler: geocoderHandler }"
      :search="{ mode: 'vendor' }"
      clearable
      :mapStyle="{ height: '60vh' }"
      @change="onChange"
    />
  </div>
</template>
<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import MapSelect from '../../map-select'
import { createAmapGeocoderHandler } from './common'

const geocoderHandler = createAmapGeocoderHandler()
const value = ref<any>()

onMounted(() => {
  setTimeout(() => {
    value.value = { longitude: 116.3976, latitude: 39.9089 }
  }, 3000)
})

function onChange(v: any, inner: any) {
  console.log('change:', v, 'inner:', inner)
}
</script>
