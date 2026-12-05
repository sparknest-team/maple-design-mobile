<script setup lang="ts">
import { ref } from 'vue'

const timestamp = ref(new Date(2026, 8, 15).getTime())
const objectValue = ref(new Date(2026, 8, 16))
</script>
<template>
  <div class="date-contract-demo">
    <mp-date v-model="timestamp" value-format="timestamp" format="DD/MM/YYYY" />
    <p>Timestamp model：{{ timestamp }}</p>
    <mp-date v-model="objectValue" value-format="Date" format="YYYY year MM Month DD Day" />
    <p>Date object model：{{ objectValue }}</p>
  </div>
</template>
<style scoped>
.date-contract-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.date-contract-demo p {
  margin: 0;
}
</style>
