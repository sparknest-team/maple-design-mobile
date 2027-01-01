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
  name: 'Tiananmen Square',
  address: 'East Chang an Avenue, Dongcheng District, Beijing',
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
      'Switched to QQMap GL: built-in TMap.service requires enabling "WebServiceAPI (Domain Whitelist)" in Tencent LBS Console.',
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
  Message.info(
    trimmed
      ? `Saved ${vendor.value} key and synced to all demos on this page`
      : 'Cleared key; demos reverted to local mode',
  )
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
  Message.info(trimmed ? 'Updated AMap securityJsCode' : 'Cleared AMap securityJsCode')
}

function onStatusChange(status: MapStatus) {
  statusText.value = status.phase
}

function onLoadError(err: unknown, source: MapLoadErrorSource) {
  const detail = err instanceof Error ? err.message : String(err)
  if (vendor.value === 'qqmapgl' && (source === 'search' || source === 'geocoder')) {
    Message.warning(
      'QQMap GL built-in service rejected: enable "WebServiceAPI (Domain Whitelist)" for this key in Tencent LBS Console, or pass custom search / geocoder functions.',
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
        { label: 'AMap', value: 'amap' },
        { label: 'QQMap (2D)', value: 'qqmap' },
        { label: 'QQMap GL', value: 'qqmapgl' },
        { label: 'Google Maps', value: 'google' },
        { label: 'Baidu MapGL', value: 'bmapgl' },
      ]"
      @change="handleVendorChange"
    />
    <p v-if="vendor === 'qqmapgl'">
      Note: 2D <code>qqmap</code> supports built-in search and geocoding out of the box, whereas <code>qqmapgl</code>'s
      built-in <code>TMap.service</code> requires enabling "WebServiceAPI (Domain Whitelist)" for the key in Tencent LBS
      Console or passing custom <code>search</code> / <code>geocoder</code> functions.
    </p>
    <mp-input
      v-model="inputKey"
      :disabled="hasLocalKey"
      :clearable="!hasLocalKey"
      :placeholder="
        hasLocalKey
          ? 'Loaded from local gitignored .env.development.local'
          : 'Enter vendor JSAPI key (auto-synced to all demos on this page via Map.setPropsDefaults)'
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
          ? 'Loaded securityJsCode from local .env.development.local'
          : 'Optional: AMap securityJsCode (auto-saves to localStorage on blur)'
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
      Active vendor: {{ vendor }} · Key source:
      {{
        hasLocalKey
          ? 'local gitignored (.env.development.local)'
          : appliedKey
            ? 'localStorage'
            : 'none (local demo mode)'
      }}
      · Engine phase: {{ statusText }}
    </p>
  </mp-space>
</template>
