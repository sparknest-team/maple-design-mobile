<template>
  <div :class="classes(n(), formatElevation(elevation, 2))" @keydown="onColumnsKeydown">
    <PairedTimeWheel
      :endpoint-only="options.rangeGrouping === 'endpoint'"
      :endpoint-values="[startValue, endValue]"
      :column-labels="columnLabels"
      :endpoint-labels="[translate('timeRangeStart'), translate('timeRangeEnd')]"
      :active-index="activeIndex"
      :disabled="disabled || readonly"
      :picker-columns="pickerColumns"
      :picker-value="pickerValue"
      :picker-binding-props="pickerBindingProps"
      @activate="activeIndex = $event"
      @change="handlePickerChange"
    >
      <template v-if="showNowButton && !$slots.actions" #now>
        <mp-button
          class="mp-temporal-wheel-now__button"
          variant="text"
          status="primary"
          size="sm"
          :disabled="nowDisabled"
          :aria-label="`${translate(activeIndex === 0 ? 'timeRangeStart' : 'timeRangeEnd')}${translate('datePickerNowButtonText')}`"
          @click="selectNow()"
        >
          {{ translate('datePickerNowButtonText') }}
        </mp-button>
      </template>
    </PairedTimeWheel>

    <div v-if="showNextDayLabel" :class="n('next-day')" role="status">{{ translate('timeRangeNextDay') }}</div>
    <p v-if="orderInvalid && !feedbackHosted" :class="n('order-error')" role="alert">
      {{ translate('timeRangeOrderError') }}
    </p>
    <slot name="extra" />
    <div v-if="$slots.actions || (!confirmHosted && (!disableConfirm || confirmationRequired))" :class="n('actions')">
      <slot
        name="actions"
        :confirm="confirm"
        :can-confirm="canConfirm"
        :value="draft"
        :select-now="selectNow"
        :now-disabled="nowDisabled"
      >
        <mp-button
          v-if="!disableConfirm || confirmationRequired"
          :class="n('confirm')"
          status="primary"
          :disabled="!canConfirm"
          @click="confirm()"
        >
          {{ translate('pickerConfirmButtonText') }}
        </mp-button>
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, inject, toRefs, type ExtractPropTypes, type PropType } from 'vue'
import { editorAuxiliaryActions, useEditorFeedback } from '../../_components/field-presentation/editor-actions'
import { navigateTemporalColumns } from '../../_utils/temporal-keyboard'
import MpButton from '../../button/base'
import { injectLocaleProvider } from '../../locale-provider/provide'
import { temporalText as t } from '../../locale/temporal-text'
import PairedTimeWheel from '../../_components/temporal-panel/PairedTimeWheel.vue'
import { getTimePickerColumnLabels } from '../../time/picker-columns'
import type { TimeValue } from '../../time/time-value'
import type { useTimePanel } from '../../time/use-time-panel'
import { createNamespace, formatElevation } from '../../utils/components'
import { props as panelProps } from '../picker-props'
import type { useMobileRangePanel } from './use-mobile-range-panel'

type ContentState = ReturnType<typeof useTimePanel<TimeValue[]>> & ReturnType<typeof useMobileRangePanel>
const { n, classes } = createNamespace('time-range-picker')

export default defineComponent({
  name: createNamespace('time-range-panel-content').name,
  components: { MpButton, PairedTimeWheel },
  props: {
    options: { type: Object as PropType<Readonly<ExtractPropTypes<typeof panelProps>>>, required: true },
    state: { type: Object as PropType<ContentState>, required: true },
  },
  setup(props) {
    const { t: pt } = injectLocaleProvider()
    const translate = (pt || t) as (key: string) => any
    const columnLabels = computed(() => getTimePickerColumnLabels(props.options, translate))
    const confirmHosted = Boolean(inject(editorAuxiliaryActions, undefined))
    const feedbackHosted = useEditorFeedback(() =>
      props.state.orderInvalid.value ? translate('timeRangeOrderError') : undefined,
    )
    // Reuse the owner's refs; no duplicate model or draft.
    return {
      onColumnsKeydown: (event: KeyboardEvent) => navigateTemporalColumns(event, '.mp-picker__column[role=listbox]'),
      confirmHosted,
      feedbackHosted,
      ...toRefs(props.options),
      ...props.state,
      n,
      columnLabels,
      classes,
      formatElevation,
      translate,
    }
  },
})
</script>
