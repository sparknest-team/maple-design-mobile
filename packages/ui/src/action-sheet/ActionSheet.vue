<template>
  <mp-popup
    :open="open"
    placement="bottom"
    :class="n('popup-radius')"
    :before-close="beforeClose"
    :swipe-to-close="swipeToClose"
    :swipe-threshold="swipeThreshold"
    :overlay="overlay"
    :overlay-class="overlayClass"
    :overlay-style="overlayStyle"
    :lock-scroll="lockScroll"
    :overlay-closable="overlayClosable"
    :esc-to-close="escToClose"
    :popup-container="popupContainer"
    :safe-area-inset-bottom="safeArea"
    :safe-area-inset-left="safeArea"
    :safe-area-inset-right="safeArea"
    :aria-label="dialogLabel()"
    :aria-labelledby="dialogLabelledby()"
    close-on-route-change
    @update:open="handleOpenChange"
    @close-error="(error, reason) => $emit('close-error', error, reason)"
    @open="$emit('open')"
    @close="$emit('close')"
    @closed="$emit('closed')"
    @opened="$emit('opened')"
    @key-escape="$emit('key-escape', $event)"
    @click-overlay="$emit('click-overlay', $event)"
  >
    <template #default="{ close, pending }">
      <div :class="classes(n(), n('$--box'))" v-bind="contentAttrs">
        <div data-popup-swipe-handle :class="n('header')">
          <div :id="titleId">
            <slot name="title">
              <div :class="n('title')">{{ title ?? translate('actionSheetTitle') }}</div>
            </slot>
          </div>
          <button type="button" :class="n('close')" :disabled="pending" @click="close('close', $event)">
            {{ translate('dialogCancelButtonText') }}
          </button>
        </div>

        <slot name="actions">
          <mp-action-item
            v-for="action in actions"
            :key="action.name"
            :name="action.name"
            :icon="action.icon"
            :icon-size="action.iconSize"
            :class-name="action.className"
            :color="action.color"
            :disabled="action.disabled"
            @click="handleSelect(action)"
          />
        </slot>
      </div>
    </template>
  </mp-popup>
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch } from 'vue'
import { call } from '@maple-design/shared-vue'
import { miscDefaults } from '../locale/misc-text'
import { useI18n } from '../locale/runtime'
import MpPopup from '../popup'
import Ripple from '../ripple'
import { createNamespace } from '../utils/components'
import { useId } from '../utils/vue-compat'
import MpActionItemComponent from './ActionItem.vue'
import type { WithNativeListeners } from '../_utils/native-listener-types'
import { type ActionSheetItem } from './index'
import { props } from './props'

const MpActionItem = MpActionItemComponent as WithNativeListeners<typeof MpActionItemComponent, 'onClick'>

const { name, n, classes } = createNamespace('action-sheet')

export default defineComponent({
  name,
  directives: { Ripple },
  components: {
    MpPopup,
    MpActionItem,
  },
  inheritAttrs: false,
  props,
  emits: ['select', 'update:open', 'open', 'opened', 'close', 'closed', 'key-escape', 'click-overlay', 'close-error'],
  setup(props, { attrs, emit }) {
    const titleId = `mp-action-sheet-title-${useId()}`
    const dialogLabel = () => (typeof attrs['aria-label'] === 'string' ? attrs['aria-label'] : undefined)
    const dialogLabelledby = () =>
      typeof attrs['aria-labelledby'] === 'string' ? attrs['aria-labelledby'] : dialogLabel() ? undefined : titleId
    const contentAttrs = computed(() =>
      Object.fromEntries(Object.entries(attrs).filter(([key]) => key !== 'aria-label' && key !== 'aria-labelledby')),
    )
    const internalOpen = ref(props.open ?? props.defaultOpen)
    watch(
      () => props.open,
      (value) => {
        if (value !== undefined) {
          internalOpen.value = value
        }
      },
      { flush: 'sync' },
    )
    const open = computed(() => props.open ?? internalOpen.value)
    function handleOpenChange(value: boolean) {
      if (props.open === undefined) {
        internalOpen.value = value
      }
      emit('update:open', value)
    }
    const { message: translate } = useI18n(miscDefaults)

    function handleSelect(action: ActionSheetItem) {
      if (action.disabled) {
        return
      }

      const { closeOnClickAction } = props
      emit('select', action)

      if (closeOnClickAction) {
        handleOpenChange(false)
      }
    }

    return {
      open,
      handleOpenChange,
      titleId,
      dialogLabel,
      dialogLabelledby,
      contentAttrs,
      translate,
      n,
      classes,
      handleSelect,
    }
  },
})
</script>
