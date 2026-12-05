<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(true)
</script>
<template>
  <mp-space direction="column" style="width: 100%" :size="16">
    <mp-form layout="vertical"
      ><mp-form-item label="Loading"><mp-switch v-model="loading" /></mp-form-item
    ></mp-form>
    <mp-input-tag :loading="loading" :default-value="['Example']" />
    <p>
      Valid loading Set the loading state explicitly. The event returns Promise Loading is controlled by business state.
    </p>
  </mp-space>
</template>
