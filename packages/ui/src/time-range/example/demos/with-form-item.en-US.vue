<script setup>
import { reactive, ref } from 'vue'

const range = ref([])
const form = ref(null)
const formData = reactive({
  period: [],
})
</script>

<template>
  <mp-space direction="column" size="lg">
    <mp-form ref="form" :model="formData">
      <mp-form-item field="period" label="Time slot" required>
        <mp-time-range v-model="formData.period" format="HH:mm" placeholder="Please select" clearable />
      </mp-form-item>
    </mp-form>
  </mp-space>
</template>
