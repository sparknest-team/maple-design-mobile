<template>
  <mp-space direction="column">
    <mp-count-to ref="counter" :from="0" :to="100" :duration="duration" @end="ends++" />
    <mp-space wrap>
      <mp-button @click="duration = duration === 0 ? 600 : 0">Toggle duration</mp-button>
      <mp-button @click="counter?.reset()">Replay</mp-button>
    </mp-space>
    <p role="status">
      Duration: {{ duration }}ms; end: {{ ends }}. 0 finishes on the next frame without scheduling continuous animation.
    </p>
  </mp-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { CountToInstance } from '@maple-design/ui-vue'

const counter = ref<CountToInstance>()
const duration = ref(0)
const ends = ref(0)
</script>
