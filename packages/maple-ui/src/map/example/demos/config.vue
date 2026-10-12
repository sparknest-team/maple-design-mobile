<template>
  <div class="map-config">
    <p class="map-config__label">切换厂商（选择后自动刷新页面）</p>
    <div class="map-config__row">
      <select v-model="vendor" class="map-config__select" @change="onVendorChange">
        <option value="amap">amap（高德）</option>
        <option value="qqmap">qqmap（腾讯）</option>
        <option value="google">google（谷歌）</option>
      </select>
    </div>
    <p class="map-config__label">JSAPI key（留空用内置）</p>
    <div class="map-config__row">
      <input v-model="mapKey" type="text" class="map-config__input" placeholder="厂商 JSAPI key" />
      <button class="map-config__btn" @click="saveKey">保存</button>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { onMounted, ref } from 'vue'

const vendor = ref('amap')
const mapKey = ref('')

function onVendorChange() {
  localStorage.setItem('mapVendor', vendor.value)
  location.reload()
}

function saveKey() {
  localStorage.setItem('mapKey', mapKey.value)
  location.reload()
}

onMounted(() => {
  vendor.value = localStorage.getItem('mapVendor') || 'amap'
  mapKey.value = localStorage.getItem('mapKey') || ''
})
</script>
<style scoped>
.map-config {
  padding: 12px 0;
}
.map-config__label {
  font-size: 13px;
  color: #4e5969;
  margin: 8px 0 6px;
}
.map-config__row {
  display: flex;
  gap: 8px;
  align-items: center;
}
.map-config__select,
.map-config__input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #d0d3d9;
  border-radius: 8px;
  font-size: 14px;
  background: #fff;
  min-height: 40px;
}
.map-config__btn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: #165dff;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  min-height: 40px;
}
</style>
