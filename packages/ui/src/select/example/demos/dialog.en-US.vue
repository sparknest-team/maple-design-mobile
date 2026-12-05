<script setup>
import { computed, ref } from 'vue'

const pickerValue = ref()
const pickerValue2 = ref()
const pickerMultiple = ref([])
const options = computed(() => [
  {
    label: 'Eat',
    value: 1,
  },
  {
    label: 'Sleep',
    value: 2,
  },
  {
    label: 'Game',
    value: 3,
    disabled: true,
  },
])
const keyOptions = computed(() => [
  {
    name: 'Eat',
    id: 1,
  },
  {
    name: 'Sleep',
    id: 2,
  },
  {
    name: 'Game',
    id: 3,
    disabled: true,
  },
])
</script>

<template>
  <mp-space direction="column" :size="['3vmin', 0]">
    <mp-select v-model="pickerValue" edit-mode="popup" placeholder="Select an option" :options="options" />
    <mp-select
      v-model="pickerValue2"
      edit-mode="popup"
      placeholder="Custom fields"
      :options="keyOptions"
      :field-names="{ label: 'name', value: 'id' }"
    />
    <mp-select
      v-model="pickerMultiple"
      edit-mode="popup"
      multiple
      show-tags
      clearable
      placeholder="Picker Multiple selection"
      :options="options"
    />
  </mp-space>
</template>

<style lang="less" scoped>
.space {
  height: 200px;
}

.selected-icon {
  margin-right: 6px;
}

.prefix {
  margin-right: 6px;
}

.suffix {
  margin-left: 6px;
}

.arrow-icon-rotate {
  transform: rotate(180deg);
}
</style>
