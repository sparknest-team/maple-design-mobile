<script setup lang="ts">
import { computed, ref } from 'vue'
import type { StepStatus, StepsSize, StepsType } from '@maple-design/ui-vue'

const current = ref(1)
const stepType = ref<StepsType>('default')
const stepSize = ref<StepsSize>('md')
const currentStatus = ref<StepStatus>('process')

const items = computed(() => [
  {
    title: 'Submit Change Request',
    description: '10:15 · Liam submitted peak-tariff update for East Grid stations',
    detail: 'Base tariff parameters, target station scope and historical baseline snapshot archived.',
  },
  {
    title: 'Automated Policy Check',
    description:
      currentStatus.value === 'error' && current.value === 1
        ? 'Blocked: Overlapping time window detected on 2 stations'
        : '10:16 · Rule engine verified power caps and billing intervals',
    detail: 'Validates kW thresholds, billing precision and contiguous time windows automatically.',
  },
  {
    title: 'Regional Lead Approval',
    description: 'Awaiting regional operations lead sign-off on revenue impact',
    detail: 'Reviewers can approve, reject with comments or add a safety co-signer on mobile.',
  },
  {
    title: 'Staged Edge Rollout',
    description: 'Push policy to 42 online station gateways and log audit receipt',
    detail: 'Canary batch of 5 stations verifies telemetry before full regional rollout.',
  },
])

const activeItem = computed(() => items.value[current.value] ?? items.value[0])
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-space wrap size="xs">
      <mp-radio-group
        v-model="stepType"
        variant="enclosed"
        size="sm"
        :options="[
          { label: 'Numbered', value: 'default' },
          { label: 'Timeline dot', value: 'dot' },
        ]"
      />
      <mp-radio-group
        v-model="stepSize"
        variant="enclosed"
        size="sm"
        :options="[
          { label: 'Medium', value: 'md' },
          { label: 'Small', value: 'sm' },
        ]"
      />
    </mp-space>

    <mp-radio-group
      v-model="currentStatus"
      variant="enclosed"
      size="sm"
      :options="[
        { label: 'Process', value: 'process' },
        { label: 'Error', value: 'error' },
        { label: 'Finish', value: 'finish' },
      ]"
    />

    <mp-card>
      <mp-steps
        v-model="current"
        orientation="vertical"
        changeable
        :type="stepType"
        :size="stepSize"
        :status="currentStatus"
      >
        <mp-step v-for="item in items" :key="item.title" :title="item.title" :description="item.description" />
      </mp-steps>
    </mp-card>

    <mp-card :title="`Stage ${current + 1} / ${items.length} · ${activeItem.title}`" :description="activeItem.detail">
      <template #title-action>
        <mp-tag :color="currentStatus === 'error' ? 'red' : currentStatus === 'finish' ? 'green' : 'brand'" size="sm">
          {{ currentStatus }}
        </mp-tag>
      </template>
      <template #footer>
        <mp-space block>
          <mp-button variant="outline" :disabled="current <= 0" @click="current -= 1">Previous</mp-button>
          <mp-button status="primary" variant="default" :disabled="current >= items.length - 1" @click="current += 1">
            Next
          </mp-button>
        </mp-space>
      </template>
    </mp-card>
  </mp-space>
</template>
