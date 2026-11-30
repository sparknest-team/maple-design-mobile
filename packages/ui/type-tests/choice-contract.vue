<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox, CheckboxGroup, Radio, RadioGroup } from '@maple-design/ui-vue'

// `Checkbox` 的受控值同时支持布尔与数组两种模式（见 checkboxValueProps.modelValue），
// TS7 的 v-model 双向推断要求绑定目标能接收 `update:modelValue` 的完整联合类型。
const checked = ref<boolean | (string | number | boolean)[] | null>(null),
  selected = ref<(string | number | boolean)[] | null>(null),
  radio = ref<string | number | boolean | null>(null)
function failed(error: unknown) {
  void error
}
function opened(value: boolean) {
  void value
}
</script>
<template>
  <Checkbox v-model="checked" @open-change="opened"
    ><template #default="{ checked }">{{ checked ? 'On' : 'Off' }}</template
    ><template #read="{ value, text }">{{ value }} {{ text }}</template></Checkbox
  >
  <CheckboxGroup v-model="selected" :max="0"
    ><template #read="{ value, text }">{{ value?.length }} {{ text }}</template></CheckboxGroup
  >
  <Radio v-model="radio" value="a"
    ><template #radio="{ checked, disabled }">{{ checked }} {{ disabled }}</template
    ><template #read="{ value, text }">{{ value }} {{ text }}</template></Radio
  >
  <RadioGroup v-model="radio" @load-error="failed"
    ><template #label="{ data, checked }">{{ data.value }} {{ checked }}</template
    ><template #read="{ value, text }">{{ value }} {{ text }}</template></RadioGroup
  >
</template>
