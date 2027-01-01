<script setup lang="ts">
import { ref } from 'vue'
import type { MapValue } from '@maple-design/ui-vue'

const location = ref<MapValue>({
  longitude: 116.397428,
  latitude: 39.90923,
  address: 'Beijing example location',
  name: 'Central Plaza',
  province: 'Beijing',
  city: 'Beijing',
})

function reset() {
  location.value = {
    longitude: 116.397428,
    latitude: 39.90923,
    address: 'Beijing example location',
    name: 'Central Plaza',
    province: 'Beijing',
    city: 'Beijing',
  }
}
</script>

<template>
  <mp-space direction="column">
    <p>
      When no map SDK key is configured, the component runs in local mode without requesting geolocation permissions or
      making network calls. Use the buttons to update the controlled location model.
    </p>
    <mp-space wrap>
      <mp-button
        @click="
          location = {
            longitude: 121.473701,
            latitude: 31.230416,
            address: 'Shanghai example location',
            name: 'People Square',
            province: 'Shanghai',
            city: 'Shanghai',
          }
        "
      >
        Use Shanghai example location
      </mp-button>
      <mp-button @click="reset">Reset position</mp-button>
    </mp-space>
    <p role="status">Current location: {{ location.address }} ({{ location.longitude }}, {{ location.latitude }})</p>
    <mp-map v-model="location" show-name style="height: 300px" />
  </mp-space>
</template>
