<script setup lang="ts">
import { computed, ref } from 'vue'
import type { MapValue } from '@maple-design/ui-vue'

type InteractionMode = 'editable' | 'readonly' | 'disabled' | 'read-pretty'
type TriggerEditMode = 'direct' | 'popup'

const interactionMode = ref<InteractionMode>('editable')
const editMode = ref<TriggerEditMode>('popup')
const showEditButton = ref(true)

const location = ref<MapValue | null>({
  longitude: 121.473701,
  latitude: 31.230416,
  name: "People's Square",
  address: '200 Renmin Avenue, Huangpu District, Shanghai',
  province: 'Shanghai',
  city: 'Shanghai',
})

const isDisabled = computed(() => interactionMode.value === 'disabled')
const isReadonly = computed(() => interactionMode.value === 'readonly')
const isReadPretty = computed(() => interactionMode.value === 'read-pretty')
const isMapReadonly = computed(() => interactionMode.value === 'readonly' || interactionMode.value === 'read-pretty')

const modeHint = computed(() => {
  if (interactionMode.value === 'disabled') {
    return 'Disabled: both MapSelect and inline Map lock all interactions.'
  }
  if (interactionMode.value === 'readonly') {
    return 'Readonly: inline Map remains pannable/zoomable for viewing, while location updates, locate, and address editing are blocked; MapSelect keeps display text without opening the sheet.'
  }
  if (interactionMode.value === 'read-pretty') {
    return 'Read-pretty: MapSelect switches to pure read presentation while inline Map stays in readonly viewing mode.'
  }
  if (editMode.value === 'popup') {
    return 'Editable (popup): renders as a borderless reference row with a right arrow; tap to open the bottom picker sheet (standard EditorPanel header and footer actions).'
  }
  return 'Editable (direct): renders as a standard bordered field trigger; tap to open the bottom picker sheet, while inline Map supports search, drag-to-pick, and address fine-tuning.'
})
</script>

<template>
  <mp-space direction="column" align="stretch">
    <mp-space wrap align="center">
      <span>Interaction state:</span>
      <mp-radio-group
        v-model="interactionMode"
        aria-label="Interaction state"
        variant="enclosed"
        size="sm"
        :options="[
          { label: 'Editable', value: 'editable' },
          { label: 'Readonly', value: 'readonly' },
          { label: 'Disabled', value: 'disabled' },
          { label: 'Read-pretty', value: 'read-pretty' },
        ]"
      />
    </mp-space>

    <mp-space wrap align="center">
      <span>MapSelect edit-mode:</span>
      <mp-radio-group
        v-model="editMode"
        aria-label="MapSelect edit trigger mode"
        variant="enclosed"
        size="sm"
        :disabled="interactionMode !== 'editable'"
        :options="[
          { label: 'direct', value: 'direct' },
          { label: 'popup', value: 'popup' },
        ]"
      />
      <mp-space align="center" :size="8">
        <span>Address edit button:</span>
        <mp-switch v-model="showEditButton" aria-label="Show address edit button" />
      </mp-space>
    </mp-space>

    <p role="status">
      {{ modeHint }} Current location:
      {{ location ? `${location.name ? `${location.name} · ` : ''}${location.address || '-'}` : 'None' }}
    </p>

    <mp-map-select
      v-model="location"
      :edit-mode="editMode"
      :disabled="isDisabled"
      :readonly="isReadonly"
      :read-pretty="isReadPretty"
      :show-edit-button="showEditButton"
      show-name
      clearable
      :empty-value="null"
      placeholder="Select location"
    />

    <mp-map
      v-model="location"
      :disabled="isDisabled"
      :readonly="isMapReadonly"
      :show-edit-button="showEditButton"
      show-name
      style="height: 300px"
    />
  </mp-space>
</template>
