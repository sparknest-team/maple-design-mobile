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
    <mp-tab-bar :before-change="beforeWait" :loading="loading"
      ><mp-tab-bar-item label="Home" name="home" /><mp-tab-bar-item label="Messages" name="messages"
    /></mp-tab-bar>
    <p>
      Valid loading Set the loading state explicitly. The event returns Promise Loading is controlled by business state.
      Turn off manual loading, then toggle or close to observe before Automatic loading feedback from the guard.
    </p>
  </mp-space>
</template>
