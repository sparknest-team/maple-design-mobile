<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
const beforeWait = () => new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 800))
</script>
<template>
  <mp-space direction="column" style="width: 100%" :size="16">
    <mp-form layout="vertical"
      ><mp-form-item label="Loading"><mp-switch v-model="loading" /></mp-form-item
    ></mp-form>
    <mp-swipe-cell :before-close="beforeWait" :loading="loading" :right-width="80"
      ><p>Swipe left</p>
      <template #right><mp-button>Delete</mp-button></template></mp-swipe-cell
    >
    <p>
      Valid loading Set the loading state explicitly. The event returns Promise Loading is controlled by business state.
      Turn off manual loading, then toggle or close to observe before Automatic loading feedback from the guard.
    </p>
  </mp-space>
</template>
