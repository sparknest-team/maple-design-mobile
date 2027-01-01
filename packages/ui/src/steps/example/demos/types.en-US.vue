<script setup lang="ts">
import { ref } from 'vue'
import type { StepsType } from '@maple-design/ui-vue'

const current = ref(1)
const statuses = ['wait', 'process', 'finish', 'error'] as const
const status = ref<(typeof statuses)[number]>('process')
const types: StepsType[] = ['default', 'arrow', 'dot', 'navigation']
</script>

<template>
  <section class="step-type-comparison">
    <mp-form-item layout="vertical" size="sm" label="Current step">
      <mp-radio-group
        v-model="current"
        aria-label="Current step"
        :options="[
          { label: '1', value: 0 },
          { label: '2', value: 1 },
          { label: '3', value: 2 },
        ]"
        variant="enclosed"
        size="sm"
      />
    </mp-form-item>
    <mp-form-item layout="vertical" size="sm" label="Status"
      ><mp-radio-group
        v-model="status"
        aria-label="Step status"
        :options="statuses.map((value) => ({ label: value, value }))"
    /></mp-form-item>
    <p>Click a step to compare the same progress.</p>
    <section v-for="type in types" :key="type" :data-step-type="type">
      <p>
        <code>{{ type }}</code>
      </p>
      <mp-steps v-model="current" :type="type" :status="status" changeable>
        <mp-step>Submit<template #description>Details</template></mp-step>
        <mp-step>Review<template #description>Review</template></mp-step>
        <mp-step>Done<template #description>Complete</template></mp-step>
      </mp-steps>
    </section>
  </section>
</template>

<style scoped></style>
