<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  Map,
  Message,
  type MapLoadErrorSource,
  type MapStatus,
  type MapValue,
  type MapProps,
} from '@maple-design/ui-vue'

interface StoredMapDemoSdk {
  vendor?: NonNullable<MapProps['vendor']>
  keys?: Partial<Record<NonNullable<MapProps['vendor']>, string>>
  securityJsCode?: string
}

const STORAGE_KEY = 'sparknest:map-demo-sdk'
const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {}

const LOCAL_ENV_KEYS: Record<NonNullable<MapProps['vendor']>, string> = {
  amap: (metaEnv.VITE_MAP_AMAP_KEY ?? '').trim(),
  qqmap: (metaEnv.VITE_MAP_QQMAP_KEY ?? '').trim(),
  qqmapgl: (metaEnv.VITE_MAP_QQMAPGL_KEY ?? metaEnv.VITE_MAP_QQMAP_KEY ?? '').trim(),
  google: (metaEnv.VITE_MAP_GOOGLE_KEY ?? '').trim(),
  bmapgl: (metaEnv.VITE_MAP_BMAPGL_KEY ?? '').trim(),
}
const LOCAL_ENV_AMAP_SECURITY = (metaEnv.VITE_MAP_AMAP_SECURITY_JS_CODE ?? '').trim()

function readStorage(): StoredMapDemoSdk {
  if (typeof window === 'undefined') {
    return {}
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as StoredMapDemoSdk) : {}
  } catch {
    return {}
  }
}

function writeStorage(next: StoredMapDemoSdk) {
  if (typeof window === 'undefined') {
    return
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function resolveVendorKey(targetVendor: NonNullable<MapProps['vendor']>, stored: StoredMapDemoSdk): string {
  return (
    LOCAL_ENV_KEYS[targetVendor] ||
    (stored.keys?.[targetVendor] ?? '').trim() ||
    (targetVendor === 'qqmapgl' ? (stored.keys?.qqmap ?? '').trim() : '')
  )
}

function syncPageSdkDefaults(nextVendor: NonNullable<MapProps['vendor']>, nextKey: string, nextSecurity: string) {
  Map.setPropsDefaults({
    vendor: nextVendor,
    apiKey: nextKey || undefined,
    securityJsCode: nextVendor === 'amap' ? nextSecurity || undefined : undefined,
  })
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('sparknest:map-demo-sdk-change', {
        detail: { vendor: nextVendor, hasKey: Boolean(nextKey) },
      }),
    )
  }
}

const initialStored = readStorage()
const initialVendor: NonNullable<MapProps['vendor']> = initialStored.vendor ?? 'amap'
const initialKey = resolveVendorKey(initialVendor, initialStored)
const initialSecurity = LOCAL_ENV_AMAP_SECURITY || (initialStored.securityJsCode ?? '').trim()

syncPageSdkDefaults(initialVendor, initialKey, initialSecurity)
onMounted(() => {
  syncPageSdkDefaults(vendor.value, appliedKey.value, appliedSecurity.value)
})

const vendor = ref<NonNullable<MapProps['vendor']>>(initialVendor)
const inputKey = ref(initialKey)
const appliedKey = ref(initialKey)
const inputSecurity = ref(initialSecurity)
const appliedSecurity = ref(initialSecurity)
const statusText = ref(initialKey ? 'loading' : 'idle')

const hasLocalKey = computed(() => Boolean(LOCAL_ENV_KEYS[vendor.value]))
const hasLocalSecurity = computed(() => Boolean(LOCAL_ENV_AMAP_SECURITY))

const location = ref<MapValue | null>({
  longitude: 116.397428,
  latitude: 39.90923,
  name: '天安门广场',
  address: '北京市东城区东长安街',
})

function handleVendorChange(next: string | number | boolean) {
  const nextVendor = next as NonNullable<MapProps['vendor']>
  const stored = readStorage()
  writeStorage({ ...stored, vendor: nextVendor })
  const resolvedKey = resolveVendorKey(nextVendor, stored)
  vendor.value = nextVendor
  inputKey.value = resolvedKey
  appliedKey.value = resolvedKey
  statusText.value = resolvedKey ? 'loading' : 'idle'
  syncPageSdkDefaults(nextVendor, resolvedKey, appliedSecurity.value)
  if (nextVendor === 'qqmapgl') {
    Message.info(
      '已切换至腾讯 GL（qqmapgl）：若使用内置检索/逆地理，请确认该 Key 已在腾讯控制台勾选 WebServiceAPI（域名白名单）',
    )
  }
}

function commitKey(rawValue: string) {
  if (hasLocalKey.value) {
    return
  }
  const trimmed = rawValue.trim()
  inputKey.value = trimmed
  if (trimmed === appliedKey.value) {
    return
  }
  const stored = readStorage()
  writeStorage({
    ...stored,
    vendor: vendor.value,
    keys: { ...(stored.keys ?? {}), [vendor.value]: trimmed },
  })
  appliedKey.value = trimmed
  statusText.value = trimmed ? 'loading' : 'idle'
  syncPageSdkDefaults(vendor.value, trimmed, appliedSecurity.value)
  Message.info(trimmed ? `已保存 ${vendor.value} 调试密钥并同步至本页全部示例` : '已清空密钥，本页示例回退本地演示模式')
}

function commitSecurity(rawValue: string) {
  if (hasLocalSecurity.value) {
    return
  }
  const trimmed = rawValue.trim()
  inputSecurity.value = trimmed
  if (trimmed === appliedSecurity.value) {
    return
  }
  const stored = readStorage()
  writeStorage({
    ...stored,
    vendor: vendor.value,
    securityJsCode: trimmed,
  })
  appliedSecurity.value = trimmed
  syncPageSdkDefaults(vendor.value, appliedKey.value, trimmed)
  Message.info(trimmed ? '已更新高德 securityJsCode' : '已清空高德 securityJsCode')
}

function onStatusChange(status: MapStatus) {
  statusText.value = status.phase
}

function onLoadError(err: unknown, source: MapLoadErrorSource) {
  const detail = err instanceof Error ? err.message : String(err)
  if (vendor.value === 'qqmapgl' && (source === 'search' || source === 'geocoder')) {
    Message.warning(
      '腾讯 GL 内置检索/逆地理调用受限：请在腾讯位置服务控制台为该 Key 勾选「WebServiceAPI（域名白名单）」，或传入自定义 search / geocoder 函数替换。',
    )
    return
  }
  Message.warning(`[${vendor.value} · ${source}] ${detail}`)
}
</script>

<template>
  <mp-space direction="column">
    <mp-radio-group
      :model-value="vendor"
      :options="[
        { label: 'AMap (高德)', value: 'amap' },
        { label: 'QQMap (腾讯 2D)', value: 'qqmap' },
        { label: 'QQMap GL (腾讯 GL)', value: 'qqmapgl' },
        { label: 'Google Maps', value: 'google' },
        { label: 'Baidu MapGL', value: 'bmapgl' },
      ]"
      @change="handleVendorChange"
    />
    <p v-if="vendor === 'qqmapgl'">
      特殊说明：腾讯 2D（<code>qqmap</code>）默认直通内置检索与逆地理；腾讯 GL（<code>qqmapgl</code>）的内置
      <code>TMap.service</code> 需在腾讯控制台为同个 Key 额外勾选「WebServiceAPI（域名白名单）」，或直接通过
      <code>search</code> / <code>geocoder</code> 属性传入业务 GIS 函数替换。
    </p>
    <mp-input
      v-model="inputKey"
      :disabled="hasLocalKey"
      :clearable="!hasLocalKey"
      :placeholder="
        hasLocalKey
          ? '已优先加载本地 .env.development.local 密钥'
          : '输入对应厂商 JSAPI Key（自动通过 Map.setPropsDefaults 同步至本页全部示例）'
      "
      @blur="commitKey(inputKey)"
      @clear="commitKey('')"
    />
    <mp-input
      v-if="vendor === 'amap'"
      v-model="inputSecurity"
      :disabled="hasLocalSecurity"
      :clearable="!hasLocalSecurity"
      :placeholder="
        hasLocalSecurity
          ? '已优先加载本地 .env.development.local 安全密钥'
          : '可选：高德 securityJsCode（失焦自动存入 localStorage）'
      "
      @blur="commitSecurity(inputSecurity)"
      @clear="commitSecurity('')"
    />
    <mp-map-select
      v-model="location"
      :vendor="vendor"
      :api-key="appliedKey || undefined"
      :security-js-code="vendor === 'amap' ? appliedSecurity || undefined : undefined"
      show-name
      clearable
      @status-change="onStatusChange"
      @load-error="onLoadError"
    />
    <p>
      当前厂商：{{ vendor }} · 密钥来源：{{
        hasLocalKey ? '本地忽略配置 (.env.development.local)' : appliedKey ? 'localStorage' : '未配置（本地演示模式）'
      }}
      · 引擎阶段：{{ statusText }}
    </p>
  </mp-space>
</template>
