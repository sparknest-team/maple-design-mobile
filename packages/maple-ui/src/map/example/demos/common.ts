/**
 * demo 公共配置：key 注入与高德 JSAPI Geocoder 逆地理（真实数据演示）。
 */
import { ref } from 'vue'

export function useDemoMapConfig() {
  const vendor = ref<'amap' | 'qqmap' | 'google' | 'bmapgl'>((localStorage.getItem('mapVendor') as any) || 'amap')
  const mapKey = ref(localStorage.getItem('mapKey') || '')
  const legacySecurityJsCode = atob('NDA1NTg5NTM3MTViZjA5ZDQ5ZGM2NTc2OWM0YjZjZTQ=')
  return { vendor, mapKey, legacySecurityJsCode }
}

export function createAmapGeocoderHandler() {
  let geocoder: any
  return async (lng: number, lat: number) => {
    if (!lng || !lat) {
      return {}
    }
    const AMap = (window as any).AMap
    return new Promise((resolve) => {
      if (!AMap?.Geocoder) {
        resolve({ address: `${lat},${lng}`, name: `${lat},${lng}`, latitude: lat, longitude: lng })
        return
      }
      if (!geocoder) {
        geocoder = new AMap.Geocoder({ radius: 1000 })
      }
      geocoder.getAddress(new AMap.LngLat(lng, lat), (status: string, result: any) => {
        if (status === 'complete' && result?.info === 'OK') {
          const rc = result.regeocode
          const ac = rc.addressComponent || {}
          resolve({
            address: rc.formattedAddress,
            name: rc.pois?.[0]?.name || rc.formattedAddress,
            province: ac.province,
            city: ac.city || ac.province,
            country: '中国',
            latitude: lat,
            longitude: lng,
          })
        } else {
          resolve({ address: `${lat},${lng}`, name: `${lat},${lng}`, latitude: lat, longitude: lng })
        }
      })
    })
  }
}
