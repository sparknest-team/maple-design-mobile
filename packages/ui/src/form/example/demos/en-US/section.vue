<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { SectionVariant } from '@maple-design/ui-vue'

const variants = { 'heading-line': 'Heading line', plain: 'Title only', outline: 'Outlined section' }
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const sizeOptions = sizes.map((value) => ({ value, label: value.toUpperCase() }))
const size = ref<(typeof sizes)[number]>('md')
const editModeOptions = [
  { value: 'direct' as const, label: 'Direct' },
  { value: 'popup' as const, label: 'Popup' },
]
const editMode = ref<(typeof editModeOptions)[number]['value']>('direct')
const variant = ref<SectionVariant>('heading-line')
const itemDivider = ref(true)
const showDetails = ref(true)
const showMarker = ref(true)
const variantOptions = computed(() =>
  (['heading-line', 'plain', 'outline'] as const).map((value) => ({ value, label: variants[value] })),
)
const model = reactive({
  event: '',
  level: '3',
  tags: [],
  remote: ['review'],
  onsite: ['review'],
  safety: '',
  points: '1',
  skill: 'L3',
  certificates: ['electric', 'entry', 'height', 'high'],
})
const eventOptions = [
  { value: 'abnormal', label: 'Multiple anomalies' },
  { value: 'equipment', label: 'Equipment failure' },
  { value: 'network', label: 'Network outage' },
  { value: 'power', label: 'Power outage' },
  { value: 'sensor', label: 'Sensor alert' },
]
const levelOptions = [
  { value: '1', label: 'Level 1' },
  { value: '2', label: 'Level 2' },
  { value: '3', label: 'Level 3' },
  { value: '4', label: 'Level 4' },
  { value: '5', label: 'Level 5' },
]
const tagsOptions = [
  { value: 'review', label: 'Pending review' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'repeat', label: 'Recurring' },
  { value: 'external', label: 'External support' },
  { value: 'followup', label: 'Follow-up needed' },
]
const remoteOptions = [
  { value: 'review', label: 'Review alert' },
  { value: 'logs', label: 'Inspect logs' },
  { value: 'metrics', label: 'Check metrics' },
  { value: 'contact', label: 'Contact operator' },
  { value: 'dispatch', label: 'Dispatch work order' },
]
const onsiteOptions = [
  { value: 'review', label: 'Verify onsite' },
  { value: 'inspect', label: 'Inspect equipment' },
  { value: 'isolate', label: 'Isolate fault' },
  { value: 'replace', label: 'Replace part' },
  { value: 'retest', label: 'Test recovery' },
]
const skillOptions = ['L1', 'L2', 'L3', 'L4', 'L5'].map((value) => ({ value, label: value }))
const certificateOptions = computed(() => [
  { value: 'electric', label: 'Low voltage' },
  { value: 'entry', label: 'Entry permit' },
  { value: 'height', label: 'Work at height' },
  { value: 'high', label: 'High voltage' },
  { value: 'welding', label: 'Welding permit' },
])
</script>

<template>
  <div data-section-demo="variants">
    <mp-form layout="vertical">
      <mp-form-item label="Form size">
        <mp-radio-group v-model="size" :options="sizeOptions" aria-label="Form size" />
      </mp-form-item>
      <mp-form-item label="Edit mode">
        <mp-radio-group v-model="editMode" :options="editModeOptions" aria-label="Edit mode" />
      </mp-form-item>
      <mp-form-item label="Section style">
        <mp-radio-group v-model="variant" :options="variantOptions" aria-label="Section style" />
      </mp-form-item>
      <mp-form-item label="Display options">
        <mp-space wrap>
          <mp-checkbox v-model="itemDivider">Item dividers</mp-checkbox>
          <mp-checkbox v-model="showDetails">Show key points</mp-checkbox>
          <mp-checkbox v-model="showMarker">Title marker</mp-checkbox>
        </mp-space>
      </mp-form-item>
    </mp-form>
    <p>Switching styles preserves your entries. An outlined section uses its border to mark the section boundary.</p>

    <mp-form
      :size="size"
      :item-divider="itemDivider"
      :model="model"
      layout="horizontal"
      label-col-flex="7rem"
      :edit-mode="editMode"
    >
      <mp-form-item
        field="event"
        :rules="[(value: unknown) => !!value || 'Select an event type']"
        label="Event type"
        required
      >
        <mp-select v-model="model.event" clearable :options="eventOptions" />
      </mp-form-item>
      <mp-form-item
        field="level"
        :rules="[(value: unknown) => !!value || 'Select an event level']"
        label="Event level"
        required
      >
        <mp-select v-model="model.level" :options="levelOptions" />
      </mp-form-item>
      <mp-form-item field="tags" label="Tags">
        <mp-select v-model="model.tags" multiple :options="tagsOptions" />
      </mp-form-item>
      <mp-form-item field="remote" label="Remote SOP">
        <mp-select v-model="model.remote" clearable multiple :options="remoteOptions" />
      </mp-form-item>

      <mp-section title="Onsite handling" :variant="variant" :show-marker="showMarker">
        <mp-form-item field="onsite" label="Onsite SOP">
          <mp-select v-model="model.onsite" multiple :options="onsiteOptions" />
        </mp-form-item>
        <mp-form-item
          field="safety"
          required
          :rules="[(value: string) => !!value?.trim() || 'Enter the safety notice']"
          label="Safety notice"
        >
          <mp-textarea v-model="model.safety" :max-length="200" show-word-limit />
        </mp-form-item>
        <mp-form-item v-if="showDetails" field="points" label="Key points">
          <mp-textarea v-model="model.points" :max-length="200" show-word-limit />
        </mp-form-item>
      </mp-section>
      <mp-divider v-if="variant !== 'outline'" />

      <mp-form-item field="skill" label="Skill level">
        <mp-select v-model="model.skill" :options="skillOptions" />
      </mp-form-item>
      <mp-form-item field="certificates" label="Certificates">
        <mp-select v-model="model.certificates" multiple :options="certificateOptions" />
      </mp-form-item>
      <mp-button html-type="submit" status="primary">Submit</mp-button>
    </mp-form>
  </div>
</template>
