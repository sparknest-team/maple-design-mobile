<template>
  <div
    :role="changeable ? 'button' : 'listitem'"
    :aria-disabled="changeable ? disabled : undefined"
    :aria-current="active ? 'step' : undefined"
    :class="cls"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <div v-if="showTail" :class="`${prefixCls}-tail`" />
    <div v-if="type !== 'arrow'" :class="`${prefixCls}-node`">
      <slot name="node" v-bind="slotScope">
        <div v-if="type !== 'dot'" :class="iconCls">
          <slot name="icon" v-bind="slotScope">
            <component :is="finishIcon" v-if="computedStatus === 'finish' && finishIcon" />
            <icon-check v-else-if="computedStatus === 'finish'" />
            <component :is="errorIcon" v-else-if="computedStatus === 'error' && errorIcon" />
            <icon-close v-else-if="computedStatus === 'error'" />
            <template v-else>{{ internalIndex + 1 }}</template>
          </slot>
        </div>
      </slot>
    </div>
    <div :class="`${prefixCls}-content`">
      <div v-if="title || $slots.title || $slots.default" :class="`${prefixCls}-title`">
        <slot name="title" v-bind="slotScope">
          <slot v-bind="slotScope">{{ title }}</slot>
        </slot>
      </div>
      <div v-if="description || $slots.description" :class="`${prefixCls}-description`">
        <slot name="description" v-bind="slotScope">{{ description }}</slot>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, inject } from 'vue'
import { createNamespace } from '../utils/components'
import { stepsInjectionKey } from './context'
import { IconCheck, IconClose } from './platform'
import { stepProps } from './props'

const { name } = createNamespace('step')
const stepsNamespace = createNamespace('steps')

export default defineComponent({
  name,
  components: { IconCheck, IconClose },
  props: stepProps,
  setup(props) {
    const steps = inject(stepsInjectionKey)
    const prefixCls = `${stepsNamespace.n()}-item`
    const iconCls = `${stepsNamespace.n()}-icon`
    const computedStatus = computed(
      () => steps?.getStatus(props.internalIndex, props.status) ?? props.status ?? 'process',
    )
    const active = computed(() => props.internalIndex === steps?.current.value)
    const showTail = computed(() =>
      Boolean(
        steps?.showLine.value && (steps.contentPlacement.value === 'bottom' || steps.orientation.value === 'vertical'),
      ),
    )
    const slotScope = computed(() => ({
      index: props.internalIndex,
      status: computedStatus.value,
      active: active.value,
      disabled: props.disabled,
    }))
    const cls = computed(() => [
      prefixCls,
      `${prefixCls}-${computedStatus.value}`,
      {
        [`${prefixCls}-active`]: active.value,
        [`${prefixCls}-next-error`]: props.internalNextStatus === 'error',
        [`${prefixCls}-disabled`]: props.disabled,
      },
    ])
    const handleClick = (event: Event) => {
      if (!props.disabled) {
        steps?.select(props.internalIndex, event)
      }
    }

    return {
      prefixCls,
      changeable: computed(() => steps?.changeable.value ?? false),
      disabled: computed(() => props.disabled),
      active,
      handleKeydown: (event: KeyboardEvent) => {
        if (
          event.target === event.currentTarget &&
          steps?.changeable.value &&
          (event.key === 'Enter' || event.key === ' ')
        ) {
          event.preventDefault()
          handleClick(event)
        }
      },
      iconCls,
      cls,
      computedStatus,
      internalIndex: computed(() => props.internalIndex),
      title: computed(() => props.title),
      description: computed(() => props.description),
      type: computed(() => steps?.type.value ?? 'default'),
      showTail,
      slotScope,
      finishIcon: computed(() => steps?.icons.value.finish),
      errorIcon: computed(() => steps?.icons.value.error),
      handleClick,
    }
  },
})
</script>
