<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string>()
const caseSensitive = ref(false)
const options = [{ value: 'fruit', label: 'Fruit', children: [{ value: 'apple', label: 'Apple' }] }]
</script>
<template>
  <mp-space direction="column" fill>
    <mp-space><mp-switch v-model="caseSensitive" /><span>Match case</span></mp-space>
    <mp-cascader
      v-model="value"
      :options="options"
      :case-sensitive="caseSensitive"
      filterable
      placeholder="Enter fruit, Fruit, apple or Apple"
    />
    <p>With case matching on, fruit does not match Fruit.</p>
  </mp-space>
</template>
