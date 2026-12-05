<script setup>
import { ref } from 'vue'

const outlineValue5 = ref()
const outlineValue6 = ref()
</script>

<template>
  <mp-space direction="column" :size="16">
    <mp-select v-model="outlineValue5" variant="outline" placeholder="Clearable" clearable>
      <mp-option label="Eat" />
      <mp-option label="Sleep" />
    </mp-select>
    <mp-select v-model="outlineValue6" variant="outline" placeholder="Customize the clear icon with a slot" clearable>
      <mp-option label="Eat" />
      <mp-option label="Sleep" />
      <template #clear-icon="{ clear }">
        <m-icon-github class="clear-icon" @click="clear" />
      </template>
    </mp-select>
  </mp-space>
</template>
