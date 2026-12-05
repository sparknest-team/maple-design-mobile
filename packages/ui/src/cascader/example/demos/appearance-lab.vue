<script setup>
import { ref } from 'vue'

const axis = ref('variant')
const selected = ref()
const styles = ['filled', 'outline', 'standard']
const sizes = ['xs', 'sm', 'md', 'lg', 'xl']
const axes = [
  { label: '样式', value: 'variant' },
  { label: '尺寸', value: 'size' },
]
const regions = [{ label: '华东', value: 'east', children: [{ label: '上海', value: 'shanghai' }] }]
</script>

<template>
  <mp-space direction="column">
    <mp-radio-group v-model="axis" :options="axes" aria-label="对比字段配置" />
    <div class="demo-config-comparison">
      <section v-for="sample in axis === 'variant' ? styles : sizes" :key="sample">
        <p>
          <code>{{ axis }}={{ sample }}</code>
        </p>
        <mp-cascader v-model="selected" :options="regions" v-bind="{ [axis]: sample }" placeholder="选择地区" />
      </section>
    </div>
  </mp-space>
</template>
