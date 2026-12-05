<script setup>
import { ref } from 'vue'

const outlineValue2 = ref()
</script>

<template>
  <mp-space direction="column" :size="16">
    <mp-select v-model="outlineValue2" variant="outline" placeholder="Associated text value">
      <mp-option label="Eat" :value="1" />
      <mp-option label="Sleep" :value="2" />
    </mp-select>
    <div class="relation">Current selection:: {{ outlineValue2 }}</div>
  </mp-space>
</template>
