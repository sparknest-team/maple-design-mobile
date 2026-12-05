<template>
  <div class="number-keyboard-example">
    <mp-input v-model="value" edit-mode="direct" readonly placeholder="Click to type" @click="open = true" />
    <mp-number-keyboard v-model="value" v-model:open="open" :max-length="11" title="Secure keyboard" />

    <mp-input
      v-model="customValue"
      edit-mode="direct"
      readonly
      placeholder="Custom theme"
      style="margin-top: 16px"
      @click="showCustom = true"
    />
    <mp-number-keyboard v-model="customValue" v-model:open="showCustom" theme="custom" extra-key="." />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
const open = ref(false)
const customValue = ref('')
const showCustom = ref(false)
</script>
