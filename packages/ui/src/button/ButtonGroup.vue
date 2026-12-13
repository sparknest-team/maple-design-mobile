<template>
  <div
    role="group"
    :class="
      classes(
        n(),
        n('$--box'),
        n(`--variant-${variant}`),
        [shape !== 'default', n(`--shape-${shape}`)],
        [vertical, n('--vertical'), n('--horizontal')],
        [variant === 'default' && !disabled, formatElevation(elevation, 1)],
      )
    "
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { createNamespace, formatElevation } from '../utils/components'
import { buttonGroupProps } from './group-props'
import { useButtons, type ButtonGroupProvider } from './group-provide'
import { useButtonDefaultSize } from './platform'

defineOptions({
  name: createNamespace('button-group').name,
})

const { n, classes } = createNamespace('button-group')

const props = defineProps(buttonGroupProps)

const { bindButtons } = useButtons()
const defaultSize = useButtonDefaultSize()

const buttonGroupProvider: ButtonGroupProvider = {
  elevation: computed(() => props.elevation),
  status: computed(() => props.status),
  size: computed(() => props.size ?? defaultSize.value),
  variant: computed(() => props.variant),
  shape: computed(() => props.shape),
  color: computed(() => props.color),
  textColor: computed(() => props.textColor),
  disabled: computed(() => props.disabled),
  stacked: computed(() => props.stacked),
  vertical: computed(() => props.vertical),
}

bindButtons(buttonGroupProvider)

defineExpose({
  buttonGroupProvider,
})
</script>
