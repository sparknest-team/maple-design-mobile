<script setup lang="ts">
import { ref } from 'vue'

const active = ref(true)
const mounted = ref(true)
const floating = ref(false)
const ripple = ref(true)
const duration = ref(250)
</script>
<template>
  <div>
    <mp-button @click="floating = !floating">Float / Float</mp-button>
    <mp-button @click="active = !active">Activate / Deactivate and reactivate</mp-button>
    <mp-button @click="mounted = !mounted">Mount / Mount</mp-button>
    <mp-button @click="ripple = !ripple">Ripple wait / Ripple wait</mp-button>
    <mp-button @click="duration = duration ? 0 : 250">Duration / Duration</mp-button>
    <p>
      Toggle floating rapidly, suspend during500ms ripple wait or layout settlement, then activate. Old tasks must not
      reset a newer phase. Underlying doubleRaf frames are not physically canceled.
    </p>
    <KeepAlive v-if="mounted">
      <mp-card
        v-if="active"
        v-model:floating="floating"
        :ripple="ripple"
        :floating-duration="duration"
        title="Floating lifecycle / Floating lifecycle"
      >
        Card content / Card content
        <template #floating-content>
          <mp-button @click.stop="floating = false">Collapse / Collapse</mp-button>
          <mp-button @click.stop="active = false">Deactivate / Deactivate</mp-button>
          <mp-button @click.stop="mounted = false">Unmount / Unmount</mp-button>
        </template>
      </mp-card>
    </KeepAlive>
  </div>
</template>
