<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { CascaderOption } from '@maple-design/ui-vue'

const value = ref<string | number | (string | number)[] | (string | number)[][]>()
const multiple = ref(false)
const pathMode = ref(false)
const empty = ref(false)
const loads = ref(0)
const options = computed(() =>
  empty.value
    ? []
    : [
        {
          value: 'frontend',
          label: 'Frontend',
          children: [
            { value: 'vue', label: 'Vue', isLeaf: true },
            { value: 'react', label: 'React', isLeaf: true },
          ],
        },
        { value: 'backend', label: 'Backend', children: [{ value: 'node', label: 'Node.js', isLeaf: true }] },
        { value: 'lazy', label: 'Load children', isLeaf: false },
      ],
)
watch([multiple, pathMode], () => {
  value.value = multiple.value ? [] : undefined
})
function loadMore(option: CascaderOption, done: (children: CascaderOption[]) => void) {
  loads.value++
  done([{ value: `${option.value}-child`, label: 'Loaded child', isLeaf: true }])
}
</script>
<template>
  <mp-space direction="column">
    <mp-space>
      <mp-checkbox v-model="multiple">Multiple selection</mp-checkbox>
      <mp-checkbox v-model="pathMode">Full path</mp-checkbox>
      <mp-checkbox v-model="empty">Empty options</mp-checkbox>
      <mp-button @click="value = multiple ? [] : undefined">Clear selection</mp-button>
    </mp-space>
    <mp-cascader-panel
      v-model="value"
      :options="options"
      :multiple="multiple"
      :path-mode="pathMode"
      :load-more="loadMore"
    >
      <template #empty><mp-tag>No options</mp-tag></template>
    </mp-cascader-panel>
    <p role="status">Selection: {{ JSON.stringify(value) }}; load requests: {{ loads }}</p>
  </mp-space>
</template>
