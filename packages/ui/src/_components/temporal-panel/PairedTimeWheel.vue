<template>
  <RangeEndpointSwitch
    v-if="endpointOnly"
    :button-class="n('endpoint')"
    :labels="endpointLabels"
    :active-index="activeIndex"
    :disabled="disabled"
    :locked="locked"
    @activate="emit('activate', $event)"
  >
    <template #default="{ index }">{{ endpointValues[index] || '—' }}</template>
  </RangeEndpointSwitch>
  <dl v-else :class="n('captions')">
    <div v-for="(label, index) in endpointLabels" :key="index" :aria-current="index === activeIndex || undefined">
      <dt>{{ label }}</dt>
      <dd>{{ endpointValues[index] || '—' }}</dd>
    </div>
  </dl>
  <div v-if="!endpointOnly" :class="n('column-labels')" :data-temporal-split="columnLabels.length">
    <div v-for="endpoint in endpointLabels" :key="endpoint" :class="n('units')" role="group" :aria-label="endpoint">
      <span v-for="(label, column) in columnLabels" :key="column" :class="n('column-label')">{{ label }}</span>
    </div>
  </div>
  <mp-picker
    role="group"
    :aria-label="endpointOnly ? endpointLabels[activeIndex] : endpointLabels.join(' / ')"
    :class="n(endpointOnly ? 'single-wheel' : 'wheel')"
    :data-temporal-split="columnLabels.length"
    v-bind="pickerBindingProps"
    :toolbar="false"
    :disabled="disabled"
    :columns="visibleColumns"
    :model-value="visibleValue"
    @pointerdown.capture="activateWheel"
    @touchstart.capture.passive="activateWheel"
    @focusin="activateWheel"
    @change="change"
  />
</template>
<script setup lang="ts">
import RangeEndpointSwitch from './RangeEndpointSwitch.vue'
import { computed } from 'vue'
import type { WithNativeAttributes } from '../../_utils/native-listener-types'
import MpPickerComponent from '../../picker/base'
import type { PickerColumnOption } from '../../picker/props'
import { createNamespace } from '../../utils/components'
import type { DateWheelOptions } from '../../date/wheel-options'

const MpPicker = MpPickerComponent as WithNativeAttributes<
  typeof MpPickerComponent,
  'role' | 'aria-label' | 'onFocusin' | 'onPointerdown' | 'onTouchstart'
>

const { n } = createNamespace('time-range-picker')
const props = defineProps<{
  columnLabels: string[]
  endpointOnly?: boolean
  endpointValues: string[]
  endpointLabels: string[]
  activeIndex: number
  disabled?: boolean
  locked?: readonly boolean[]
  pickerColumns: PickerColumnOption[][]
  pickerValue: (string | number)[]
  pickerBindingProps: DateWheelOptions
}>()
const emit = defineEmits<{ activate: [index: number]; change: [values: (string | number)[]] }>()
const start = computed(() => props.activeIndex * props.columnLabels.length)
const visibleColumns = computed(() =>
  props.endpointOnly
    ? props.pickerColumns.slice(start.value, start.value + props.columnLabels.length)
    : props.pickerColumns,
)
const visibleValue = computed(() =>
  props.endpointOnly
    ? props.pickerValue.slice(start.value, start.value + props.columnLabels.length)
    : props.pickerValue,
)
function change(values: (string | number)[]) {
  if (!props.endpointOnly) {
    return emit('change', values)
  }
  const next = [...props.pickerValue]
  next.splice(start.value, props.columnLabels.length, ...values)
  emit('change', next)
}
function activateWheel(event: Event) {
  if (props.endpointOnly) {
    return
  }
  const root = event.currentTarget as HTMLElement
  const column = (event.target as HTMLElement).closest('[role="listbox"]')
  const index = Array.from(root.querySelectorAll('[role="listbox"]')).indexOf(column as HTMLElement)
  if (index >= 0) {
    const side = index >= props.columnLabels.length ? 1 : 0
    if (!props.disabled && !props.locked?.[side]) {
      emit('activate', side)
    }
  }
}
</script>
