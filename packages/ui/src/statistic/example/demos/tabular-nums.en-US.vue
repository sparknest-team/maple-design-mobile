<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const values = [1111, 8888, 1010, 9090]
const count = ref(values[0])
const index = ref(0)
let timer

onMounted(() => {
  timer = window.setInterval(() => {
    index.value = (index.value + 1) % values.length
    count.value = values[index.value]
  }, 800)
})

onUnmounted(() => {
  window.clearInterval(timer)
})
</script>

<template>
  <p class="statistic-example__hint">The number stays at four digits. Watch the line on its right.</p>
  <mp-space direction="column" size="lg">
    <mp-statistic
      title="Proportional digits (the marker moves)"
      :value="count"
      suffix="|"
      :value-style="{ fontVariantNumeric: 'proportional-nums' }"
    />
    <mp-statistic title="Tabular digits (the marker stays still)" :value="count" suffix="|" tabular-nums />
  </mp-space>
</template>

<style scoped>
.statistic-example__hint {
  margin: 0 0 12px;
  color: var(--mp-sys-color-content-tertiary);
  font-size: var(--mp-font-size-sm);
  line-height: 1.5;
}
</style>
