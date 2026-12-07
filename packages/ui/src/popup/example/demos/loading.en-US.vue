<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
const open = ref(false)
const beforeWait = () => new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 800))
</script>
<template>
  <mp-space direction="column" style="width: 100%" :size="16">
    <mp-form layout="vertical"
      ><mp-form-item label="Loading"><mp-switch v-model="loading" /></mp-form-item
    ></mp-form>
    <mp-button @click="open = true">Open</mp-button
    ><mp-popup v-model:open="open" :before-close="beforeWait" :loading="loading"
      ><mp-space direction="column"
        ><p>Controlled loading</p>
        <mp-button @click="loading = !loading">Toggle loading</mp-button
        ><mp-button @click="open = false">Close</mp-button></mp-space
      ></mp-popup
    >
    <p>
      Valid loading Set the loading state explicitly. The event returns Promise Loading is controlled by business state.
      Turn off manual loading, then toggle or close to observe before Automatic loading feedback from the guard.
    </p>
  </mp-space>
</template>
