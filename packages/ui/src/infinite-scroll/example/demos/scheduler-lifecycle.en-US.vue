<script setup>
import { ref } from 'vue'

const first = ref()
const second = ref()
const alternate = ref(false)
const active = ref(true)
const status = ref('idle')
const loads = ref(0)
const load = () => {
  loads.value++
  status.value = 'finished'
}
</script>
<template>
  <div>
    <mp-button @click="alternate = !alternate">Switch target / Switch target</mp-button>
    <mp-button @click="active = !active">Activate / Deactivate and reactivate</mp-button>
    <mp-button @click="status = 'idle'">New status cycle / New status cycle</mp-button>
    <p>Loads / Load count: {{ loads }}. Old checks must not replay / A stale check cannot be replayed.</p>
    <div ref="first" style="height: 100px; overflow: auto"><div style="height: 300px">Target A</div></div>
    <div ref="second" style="height: 100px; overflow: auto"><div style="height: 300px">Target B</div></div>
    <KeepAlive>
      <mp-infinite-scroll
        v-if="active"
        v-model:status="status"
        :target="alternate ? second : first"
        :immediate="false"
        @load="load"
      >
        <div>Detector / Detect the bottom</div>
      </mp-infinite-scroll>
    </KeepAlive>
  </div>
</template>
