<script setup>
import { ref } from 'vue'

const axis = ref('variant')
const selected = ref()
const styles = ['filled', 'outline', 'standard']
const sizes = ['xs', 'sm', 'md', 'lg', 'xl']
const axes = [
  { label: 'Style', value: 'variant' },
  { label: 'Size', value: 'size' },
]
const regions = [{ label: 'East China', value: 'east', children: [{ label: 'Shanghai', value: 'shanghai' }] }]
</script>

<template>
  <mp-space direction="column">
    <mp-radio-group v-model="axis" :options="axes" aria-label="Compare field settings" />
    <div class="demo-config-comparison">
      <section v-for="sample in axis === 'variant' ? styles : sizes" :key="sample">
        <p>
          <code>{{ axis }}={{ sample }}</code>
        </p>
        <mp-cascader v-model="selected" :options="regions" v-bind="{ [axis]: sample }" placeholder="Select a region" />
      </section>
    </div>
  </mp-space>
</template>
