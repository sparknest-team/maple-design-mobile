<template>
  <div :class="[n('current'), c(), inlineTime && showTime && c('--inline-time')]" aria-live="polite">
    <div :class="[n('current-date'), c('date')]">
      <span v-if="label" :class="[n('current-label'), c('label')]">{{ label }}</span>
      <span v-if="inlineTime && showTime && shortLabel" :class="c('short-label')">{{ shortLabel }}</span>
      <span :class="[n('current-value'), c('value')]"
        >{{ date
        }}<span v-if="inlineTime && showTime && time" :class="n('current-time-value')">{{ ' ' + time }}</span></span
      >
    </div>
    <div v-if="showTime" :class="[n('current-time'), c('time')]">
      <span v-if="!inlineTime" :class="[n('current-time-value'), c('time-value')]">{{ time }}</span>
      <MpButton
        variant="text"
        :class="[n('view-toggle'), c('toggle')]"
        :aria-label="toggleLabel"
        :title="toggleLabel"
        :aria-pressed="view === 'time'"
        @click="emit('update:view', view === 'date' ? 'time' : 'date')"
      >
        <IconClockCircle v-if="view === 'date'" aria-hidden="true" />
        <IconCalendar v-else aria-hidden="true" />
      </MpButton>
    </div>
  </div>
</template>
<script setup lang="ts">
import MpButton from '../../button/base'
import { computed, type PropType } from 'vue'
import { IconCalendar, IconClockCircle } from '@maple-design/icons-vue'
import { injectLocaleProvider } from '../../locale-provider/provide'
import { dateText as t } from '../../locale/date-text'
import { createNamespace } from '../../utils/components'

defineOptions({ name: createNamespace('temporal-current').name })
const props = defineProps({
  prefix: { type: String, default: 'date-picker' },
  label: String,
  shortLabel: String,
  date: String,
  time: String,
  showTime: Boolean,
  inlineTime: Boolean,
  view: { type: String as PropType<'date' | 'time'>, default: 'date' },
})
const emit = defineEmits<{ 'update:view': [view: 'date' | 'time'] }>()
const { n } = createNamespace(props.prefix)
const { n: c } = createNamespace('temporal-current')
const { t: pt } = injectLocaleProvider()
const toggleLabel = computed(() => (pt ?? t)(props.view === 'date' ? 'timePickerHint' : 'datePickerHint'))
</script>
