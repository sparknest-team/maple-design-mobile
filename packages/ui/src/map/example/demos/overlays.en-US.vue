<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Message, type MapInstance, type MapProps, type MapStatus, type MapValue } from '@maple-design/ui-vue'

const SVG_NS = 'http://www.w3.org/2000/svg'

const project = (lng: number, lat: number) => ({
  x: ((lng - 116.386) / 0.024) * 400,
  y: ((39.918 - lat) / 0.017) * 240,
})

const demoProvider: NonNullable<MapProps['provider']> = {
  vendor: 'amap',
  nativeCrs: 'gcj02',
  defaultCrs: 'gcj02',
  capabilities: {
    pitch: false,
    rotation: false,
    nativeAdcode: false,
    domMarker: true,
    batchMarkerLayer: false,
    vectorCircle: true,
  },
  async load() {},
  createMapDriver(container, init) {
    let center = init.center
    let zoom = init.zoom
    const svg = document.createElementNS(SVG_NS, 'svg')
    svg.setAttribute('viewBox', '0 0 400 240')
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice')
    svg.style.cssText = 'width:100%;height:100%;display:block;'
    container.innerHTML = ''
    container.appendChild(svg)

    return {
      bindEvents: () => () => {},
      getCamera: () => ({ center, zoom, pitch: 0, rotation: 0 }),
      setCamera: (opts) => {
        if (opts.center) {
          center = opts.center
        }
        if (opts.zoom !== undefined) {
          zoom = opts.zoom
        }
      },
      getBounds: () => ({ southWest: { lng: 116.386, lat: 39.901 }, northEast: { lng: 116.41, lat: 39.918 } }),
      fitBounds: () => {},
      resize: () => {},
      project: (lngLat) => project(lngLat.lng, lngLat.lat),
      unproject: (pt) => ({ lng: 116.386 + (pt.x / 400) * 0.024, lat: 39.918 - (pt.y / 240) * 0.017 }),
      setInteraction: () => {},
      createMarker: (markerInit) => {
        const el = document.createElementNS(SVG_NS, 'circle')
        const pt = project(markerInit.position.lng, markerInit.position.lat)
        el.setAttribute('cx', pt.x.toFixed(1))
        el.setAttribute('cy', pt.y.toFixed(1))
        el.setAttribute('r', '7')
        el.setAttribute('fill', '#1677ff')
        el.setAttribute('stroke', '#ffffff')
        el.setAttribute('stroke-width', '2.5')
        svg.appendChild(el)
        return {
          update: () => {},
          remove: () => el.remove(),
          getNativeInstance: () => el,
        }
      },
      createPolyline: (lineInit) => {
        const el = document.createElementNS(SVG_NS, 'polyline')
        const pts = lineInit.path
          .map((p) => {
            const { x, y } = project(p.lng, p.lat)
            return `${x.toFixed(1)},${y.toFixed(1)}`
          })
          .join(' ')
        el.setAttribute('points', pts)
        el.setAttribute('fill', 'none')
        el.setAttribute('stroke', lineInit.strokeColor)
        el.setAttribute('stroke-width', String(lineInit.strokeWeight))
        el.setAttribute('stroke-linecap', 'round')
        svg.appendChild(el)
        return {
          update: () => {},
          onClick: () => () => {},
          remove: () => el.remove(),
          getNativeInstance: () => el,
        }
      },
      createPolygon: (polyInit) => {
        const el = document.createElementNS(SVG_NS, 'polygon')
        const pts = polyInit.path
          .map((p) => {
            const { x, y } = project(p.lng, p.lat)
            return `${x.toFixed(1)},${y.toFixed(1)}`
          })
          .join(' ')
        el.setAttribute('points', pts)
        el.setAttribute('fill', polyInit.fillColor)
        el.setAttribute('fill-opacity', String(polyInit.fillOpacity))
        el.setAttribute('stroke', polyInit.strokeColor)
        el.setAttribute('stroke-width', String(polyInit.strokeWeight))
        svg.insertBefore(el, svg.firstChild)
        return {
          update: () => {},
          onClick: () => () => {},
          remove: () => el.remove(),
          getNativeInstance: () => el,
        }
      },
      createCircle: () => ({
        update: () => {},
        remove: () => {},
        getNativeInstance: () => null,
      }),
      createInfoWindow: () => ({
        open: () => {},
        close: () => {},
        update: () => {},
        remove: () => {},
        getNativeInstance: () => null,
      }),
      destroy: () => svg.remove(),
      getNativeInstance: () => svg,
    }
  },
  createServiceDriver: () => ({
    async reverseGeocode(pos) {
      return {
        name: 'Central Hub',
        address: `East Chang An Ave, Beijing (${pos.lng.toFixed(3)}, ${pos.lat.toFixed(3)})`,
      }
    },
  }),
}

const mapRef = ref<MapInstance>()
const overlaysMounted = ref(false)
const centerPoint = ref<MapValue>({
  longitude: 116.397428,
  latitude: 39.90923,
  name: 'Central Hub',
  address: 'East Chang An Ave, Beijing',
})

const route: Array<[number, number]> = [
  [116.392, 39.906],
  [116.397428, 39.90923],
  [116.404, 39.913],
]

const fence: Array<[number, number]> = [
  [116.39, 39.904],
  [116.406, 39.904],
  [116.406, 39.915],
  [116.39, 39.915],
]

const cleanups: Array<() => void> = []

function clearOverlays(notify = false) {
  for (const dispose of cleanups.splice(0)) {
    dispose()
  }
  overlaysMounted.value = false
  if (notify) {
    Message.info('Cleared all custom overlays')
  }
}

function mountNativeOverlays(notify = false) {
  clearOverlays(false)
  const map = mapRef.value?.getMap()
  if (!map) {
    return
  }

  const polygon = map.addPolygon({
    path: fence,
    strokeColor: '#1677ff',
    strokeWeight: 2,
    fillColor: '#1677ff',
    fillOpacity: 0.12,
  })
  const polyline = map.addPolyline({
    path: route,
    strokeColor: '#1677ff',
    strokeWeight: 4,
  })
  const marker = map.addMarker({
    position: [116.397428, 39.90923],
  })

  cleanups.push(
    () => marker.remove(),
    () => polyline.remove(),
    () => polygon.remove(),
  )

  overlaysMounted.value = true
  if (notify) {
    Message.success('Mounted Marker, Polyline, and Polygon overlays')
  }
}

function handleStatusChange(status: MapStatus) {
  if (status.phase === 'ready') {
    mountNativeOverlays(false)
  } else {
    clearOverlays(false)
  }
}

function hasConfiguredDemoKey(): boolean {
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {}
  const envKeys: Record<string, string> = {
    amap: (metaEnv.VITE_MAP_AMAP_KEY ?? '').trim(),
    qqmap: (metaEnv.VITE_MAP_QQMAP_KEY ?? '').trim(),
    qqmapgl: (metaEnv.VITE_MAP_QQMAPGL_KEY ?? metaEnv.VITE_MAP_QQMAP_KEY ?? '').trim(),
    google: (metaEnv.VITE_MAP_GOOGLE_KEY ?? '').trim(),
    bmapgl: (metaEnv.VITE_MAP_BMAPGL_KEY ?? '').trim(),
  }
  if (typeof window === 'undefined') {
    return Boolean(envKeys.amap)
  }
  try {
    const raw = window.localStorage.getItem('sparknest:map-demo-sdk')
    const parsed = raw ? (JSON.parse(raw) as { vendor?: string; keys?: Record<string, string> }) : {}
    const v = parsed.vendor ?? 'amap'
    const k =
      envKeys[v] || (parsed.keys?.[v] ?? '').trim() || (v === 'qqmapgl' ? (parsed.keys?.qqmap ?? '').trim() : '')
    return Boolean(k)
  } catch {
    return Boolean(envKeys.amap)
  }
}

const useLiveSdk = ref(hasConfiguredDemoKey())
const handleDemoSdkChange = () => {
  useLiveSdk.value = hasConfiguredDemoKey()
}
onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('sparknest:map-demo-sdk-change', handleDemoSdkChange)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('sparknest:map-demo-sdk-change', handleDemoSdkChange)
  }
  clearOverlays(false)
})
</script>

<template>
  <mp-space direction="column">
    <p>
      Renders overlays directly on the live basemap when a debug key is configured, or falls back to a keyless
      <code>provider</code> mock driver otherwise—calling <code>addMarker</code>, <code>addPolyline</code>, and
      <code>addPolygon</code> directly on <code>getMap()</code> with plain coordinate tuples once <code>ready</code>.
    </p>
    <mp-space>
      <mp-button :disabled="overlaysMounted" @click="mountNativeOverlays(true)">Mount Overlays</mp-button>
      <mp-button :disabled="!overlaysMounted" @click="clearOverlays(true)">Clear Overlays</mp-button>
    </mp-space>
    <mp-map
      ref="mapRef"
      v-model="centerPoint"
      :provider="useLiveSdk ? undefined : demoProvider"
      :searchable="false"
      :zoom="14"
      style="height: 320px"
      @status-change="handleStatusChange"
    />
  </mp-space>
</template>
