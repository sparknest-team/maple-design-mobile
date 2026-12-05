<script setup lang="ts">
import { ref } from 'vue'

const active = ref('first')
</script>

<template>
  <mp-tabs v-model="active">
    <mp-tabs-navs aria-label="Step">
      <mp-tab-nav name="first" title="Step one" />
      <mp-tab-nav name="second" title="Step two" />
    </mp-tabs-navs>
    <mp-tabs-items>
      <mp-tab-item name="first">Enter details</mp-tab-item>
      <mp-tab-item name="second">Confirm details</mp-tab-item>
    </mp-tabs-items>
  </mp-tabs>
  <mp-button @click="active = active === 'first' ? 'second' : 'first'">Next step</mp-button>
</template>
