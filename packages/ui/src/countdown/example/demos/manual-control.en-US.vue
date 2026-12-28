<script setup>
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const countdownRef = ref()
function handleEnd() {
  Message.info('end!')
}
</script>

<template>
  <mp-countdown ref="countdownRef" :time="5000" :auto-start="false" format="ss.SSS" @end="handleEnd" />
  <mp-row justify="space-between" align="center" style="margin-top: 10px">
    <mp-button status="primary" @click="countdownRef.start()">Start</mp-button>
    <mp-button @click="countdownRef.pause()">Pause</mp-button>
    <mp-button @click="countdownRef.reset()">Reset</mp-button>
  </mp-row>
</template>

<style scoped>
.countdown-example-block {
  background: var(--mp-sys-color-action-primary);
  color: var(--mp-color-white);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  padding: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.countdown-example-colon {
  margin: 0 5px;
  font-size: 18px;
  font-weight: 500;
}
</style>
