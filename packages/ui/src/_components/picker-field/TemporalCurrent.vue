<template>
  <div :class="[n('current'), c(), toggleOnly && c('--toggle-only')]" :aria-live="toggleOnly ? undefined : 'polite'">
    <slot />
    <div v-if="!toggleOnly" :class="[n('current-date'), c('date')]">
      <span :class="[n('current-value'), c('value')]">{{ date }}</span>
    </div>
    <div v-if="showTime" :class="[n('current-time'), c('time')]">
      <span v-if="!toggleOnly" :class="[n('current-time-value'), c('time-value')]">{{ time }}</span>
      <MpButton
        variant="tonal"
        status="primary"
        :class="[n('view-toggle'), c('toggle')]"
        :aria-label="switchValue ? toggleLabel + ' ' + switchValue : toggleLabel"
        :title="toggleLabel"
        :aria-pressed="view === 'time'"
        @click="emit('update:view', view === 'date' ? 'time' : 'date')"
      >
        <template #icon>
          <IconClockCircle v-if="view === 'date'" aria-hidden="true" />
          <IconCalendar v-else aria-hidden="true" />
        </template>
        {{ switchValue || toggleLabel }}
      </MpButton>
    </div>
  </div>
</template>
<script setup lang="ts">
import MpButton from '../../button/base'
import { computed, type PropType } from 'vue'
import { IconCalendar, IconClockCircle } from '@maple-design/icons-vue'
import { defaultDateTextDatePickerHint, defaultDateTextTimePickerHint } from '../../locale/defaults/date'
import { useI18n } from '../../locale/runtime'
import { createNamespace } from '../../utils/components'

defineOptions({ name: createNamespace('temporal-current').name })
const props = defineProps({
  prefix: { type: String, default: 'date-picker' },
  date: String,
  time: String,
  showTime: Boolean,
  toggleOnly: Boolean,
  switchValue: String,
  view: { type: String as PropType<'date' | 'time'>, default: 'date' },
})
const emit = defineEmits<{ 'update:view': [view: 'date' | 'time'] }>()
const { n } = createNamespace(props.prefix)
const { n: c } = createNamespace('temporal-current')
const { message } = useI18n({
  datePickerHint: defaultDateTextDatePickerHint,
  timePickerHint: defaultDateTextTimePickerHint,
})
const toggleLabel = computed(() => message<string>(props.view === 'date' ? 'timePickerHint' : 'datePickerHint'))
</script>
