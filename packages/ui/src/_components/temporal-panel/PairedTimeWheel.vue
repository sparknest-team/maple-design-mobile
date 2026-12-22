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
  <dl v-else-if="!hideCaptions" :class="n('captions')">
    <div v-for="(label, index) in endpointLabels" :key="index" :aria-current="index === activeIndex || undefined">
      <dt>{{ label }}</dt>
      <dd>{{ endpointValues[index] || '—' }}</dd>
    </div>
  </dl>
  <div :class="classes(n('wheel-area'), [Boolean($slots.now), 'mp-temporal-wheel-with-now'])">
    <div v-if="!endpointOnly" :class="n('column-labels')" :data-temporal-split="columnLabels.length">
      <div
        v-for="(endpoint, sideIndex) in endpointLabels"
        :key="endpoint"
        :class="n('units')"
        role="group"
        :aria-label="endpoint"
        @pointerdown.capture="!disabled && !locked?.[sideIndex] && emit('activate', sideIndex)"
      >
        <span v-for="(label, column) in columnLabels" :key="column" :class="n('column-label')">{{ label }}</span>
      </div>
    </div>
    <mp-picker
      role="group"
      :aria-label="endpointOnly ? endpointLabels[activeIndex] : endpointLabels.join(' / ')"
      :class="n(endpointOnly ? 'single-wheel' : 'wheel')"
      :data-temporal-split="columnLabels.length"
      :data-active-endpoint="endpointOnly ? undefined : activeIndex"
      v-bind="pickerBindingProps"
      :toolbar="false"
      :disabled="disabled"
      :columns="visibleColumns"
      :model-value="visibleValue"
      @pointerdown.capture="activateWheel"
      @touchstart.capture.passive="activateWheel"
      @wheel.capture.passive="activateWheel"
      @click.capture="activateWheel"
      @focusin="activateWheel"
      @change="change"
    />
    <div v-if="$slots.now" class="mp-temporal-wheel-now"><slot name="now" /></div>
  </div>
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
  'role' | 'aria-label' | 'onFocusin' | 'onPointerdown' | 'onTouchstart' | 'onWheel' | 'onClick'
>

const { n, classes } = createNamespace('time-range-picker')
const props = defineProps<{
  columnLabels: string[]
  endpointOnly?: boolean
  hideCaptions?: boolean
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
const slice = <T,>(items: T[]) =>
  props.endpointOnly ? items.slice(start.value, start.value + props.columnLabels.length) : items
const visibleColumns = computed(() => slice(props.pickerColumns))
const visibleValue = computed(() => slice(props.pickerValue))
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
  const column = (event.target as HTMLElement).closest('[role="listbox"]')
  const index = [...(event.currentTarget as HTMLElement).querySelectorAll('[role="listbox"]')].indexOf(
    column as HTMLElement,
  )
  if (index >= 0) {
    const side = index >= props.columnLabels.length ? 1 : 0
    if (!props.disabled && !props.locked?.[side]) {
      emit('activate', side)
    }
  }
}
</script>
