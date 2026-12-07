<template>
  <div v-if="quick" :class="n()" role="group" aria-label="快捷选择">
    <Button
      v-for="(item, index) in quick.items.value"
      :key="index"
      variant="tonal"
      size="xs"
      :class="n('item')"
      :disabled="quick.disabled(item)"
      @mouseenter="quick.preview(item)"
      @mouseleave="quick.preview()"
      @focus="quick.preview(item)"
      @blur="quick.preview()"
      @click="quick.choose(index) && emit('choose')"
      ><template v-if="typeof item.label === 'function'"><component :is="item.label" /></template
      ><template v-else>{{ item.label }}</template></Button
    >
  </div>
</template>
<script setup lang="ts">
import ButtonComponent from '../button/base'
import type { WithNativeListeners } from '../_utils/native-listener-types'
import { createNamespace } from '../utils/components'
import { useRangeQuickPanel } from './range-quick-selection'

const Button = ButtonComponent as WithNativeListeners<
  typeof ButtonComponent,
  'onBlur' | 'onFocus' | 'onMouseenter' | 'onMouseleave'
>

defineOptions({ name: createNamespace('date-range-quick-panel').name })
const { n } = createNamespace('date-range-quick-panel')
const emit = defineEmits<{ choose: [] }>()
const quick = useRangeQuickPanel()
</script>
