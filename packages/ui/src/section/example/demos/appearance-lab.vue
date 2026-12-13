<script setup>
import { computed as demoComputed, reactive as __demoReactive, ref as demoRef, ref } from 'vue'

const showMarker = ref(true)
const __demoAppearance = __demoReactive({ variant: 'heading-line', size: 'md', status: 'default' })
const demoCompareFields = [
  { name: 'variant', values: ['heading-line', 'plain', 'tonal', 'outline'] },
  { name: 'size', values: ['xs', 'sm', 'md', 'lg', 'xl'] },
  { name: 'status', values: ['default', 'info', 'success', 'warning', 'danger'] },
]
const demoCompareAxis = demoRef('variant')
const demoComparedOptions = demoComputed(
  () => demoCompareFields.find((field) => field.name === demoCompareAxis.value)?.values ?? [],
)
</script>
<template>
  <mp-space direction="column" :size="16">
    <mp-form layout="vertical">
      <mp-form-item layout="vertical" size="sm" label="variant">
        <mp-radio-group
          v-model="__demoAppearance['variant']"
          aria-label="variant"
          :options="[
            { label: 'heading-line', value: 'heading-line' },
            { label: 'plain', value: 'plain' },
            { label: 'tonal', value: 'tonal' },
            { label: 'outline', value: 'outline' },
          ]"
          variant="enclosed"
          size="sm"
        />
      </mp-form-item>
      <mp-form-item layout="vertical" size="sm" label="size">
        <mp-radio-group
          v-model="__demoAppearance['size']"
          aria-label="size"
          :options="[
            { label: 'xs', value: 'xs' },
            { label: 'sm', value: 'sm' },
            { label: 'md', value: 'md' },
            { label: 'lg', value: 'lg' },
            { label: 'xl', value: 'xl' },
          ]"
          variant="enclosed"
          size="sm"
        />
      </mp-form-item>
      <mp-form-item layout="vertical" size="sm" label="status">
        <mp-radio-group
          v-model="__demoAppearance['status']"
          aria-label="status"
          :options="[
            { label: 'default', value: 'default' },
            { label: 'info', value: 'info' },
            { label: 'success', value: 'success' },
            { label: 'warning', value: 'warning' },
            { label: 'danger', value: 'danger' },
          ]"
          variant="enclosed"
          size="sm"
        />
      </mp-form-item>
    </mp-form>
    <p class="demo-config-comparison-hint">
      选择一个对比维度；其他配置和内容保持一致。输入类示例共享同一个值，便于比较外观。
    </p>
    <mp-radio-group
      v-model="demoCompareAxis"
      aria-label="对比配置"
      :options="demoCompareFields.map((field) => ({ label: field.name, value: field.name }))"
    />
    <div class="demo-config-comparison">
      <section v-for="sample in demoComparedOptions" :key="String(sample)">
        <p>
          <code>{{ demoCompareAxis }}={{ sample }}</code>
        </p>
        <mp-section
          title="发布概览"
          description="对照分区的底色、分隔线与状态色条表现。"
          :show-marker="showMarker"
          v-bind="{ ...__demoAppearance, [demoCompareAxis]: sample }"
          >可用区：华东一区</mp-section
        >
      </section>
    </div>
  </mp-space>
</template>

<style scoped>
.demo-config-comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 20px;
  min-width: 0;
  max-width: 100%;
}
.demo-config-comparison > section {
  min-width: 0;
}
.demo-config-comparison p {
  margin: 0 0 8px;
}
</style>
