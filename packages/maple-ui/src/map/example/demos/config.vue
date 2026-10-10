<template>
  <div>
    <var-cell>厂商切换（amap / qqmap / google）+ key 配置</var-cell>
    <div class="config-row">
      <var-select v-model="vendor" placeholder="厂商" @change="onVendorChange">
        <var-option value="amap">amap（高德）</var-option>
        <var-option value="qqmap">qqmap（腾讯）</var-option>
        <var-option value="google">google（谷歌）</var-option>
      </var-select>
    </div>
    <div class="config-row">
      <var-input v-model="mapKey" placeholder="JSAPI key（留空用内置）" />
      <var-button type="primary" size="small" @click="saveKey">保存</var-button>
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
.config-row {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  align-items: center;
}
</style>
