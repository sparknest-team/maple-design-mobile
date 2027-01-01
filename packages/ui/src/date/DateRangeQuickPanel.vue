<template>
  <div v-if="quick" :class="n()" role="group" :aria-label="labelText">
    <button
      v-for="({ item, disabled, selected, summary }, index) in entries"
      :key="index"
      type="button"
      :class="[n('item'), { [n('item--selected')]: selected }]"
      :aria-pressed="selected"
      :disabled="disabled"
      @mouseenter="quick.preview(item)"
      @mouseleave="quick.preview()"
      @focus="quick.preview(item)"
      @blur="quick.preview()"
      @click="quick.choose(index)"
    >
      <span :class="n('label')">
        <component :is="item.label" v-if="typeof item.label === 'function'" />
        <template v-else>{{ item.label }}</template>
      </span>
      <span :class="n('meta')" aria-hidden="true">
        <span v-if="summary" :class="n('value')">{{ summary }}</span>
        <span :class="n('check')"><IconCheck v-if="selected" /></span>
      </span>
    </button>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { IconCheck } from '@maple-design/icons-vue'
import { defaultDateQuickOpen } from '../locale/defaults/date'
import { useI18n } from '../locale/runtime'
import { createNamespace } from '../utils/components'
import { useRangeQuickPanel } from './range-quick-selection'

defineOptions({ name: createNamespace('date-range-quick-panel').name })
const { n } = createNamespace('date-range-quick-panel')
const { t } = useI18n({ 'dateQuick.open': defaultDateQuickOpen })
const labelText = computed(() => t('dateQuick.open', defaultDateQuickOpen))
const quick = useRangeQuickPanel()
const entries = computed(() => (quick ? quick.items.value.map((item) => ({ item, ...quick.describe(item) })) : []))
</script>
