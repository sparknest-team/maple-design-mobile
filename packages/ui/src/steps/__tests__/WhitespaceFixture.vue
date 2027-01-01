<template>
  <Steps id="whitespace" :default-value="1" changeable><Step title="First" /> <Step title="Second" /></Steps>
</template>

<script setup lang="ts">
import Steps, { Step } from '..'
</script>
