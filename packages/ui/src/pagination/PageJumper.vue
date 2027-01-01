<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import type { PropType } from 'vue'
import { createNamespace } from '../utils/components'
import type { ComponentSize } from '../utils/constants'
import PaginationInput from './PageInput.vue'
import { usePaginationLocale } from './platform'
import { getLegalPage } from './utils'

defineOptions({ name: createNamespace('pagination-jumper').name })
const props = defineProps({
  draftCache: { type: Object as PropType<{ page: number; text: string | undefined }>, default: undefined },
  isMigrating: { type: Function as PropType<() => boolean>, required: true },
  current: { type: Number, required: true },
  pages: { type: Number, required: true },
  simple: Boolean,
  disabled: Boolean,
  size: String as PropType<ComponentSize>,
})
const emit = defineEmits<{ (event: 'change', page: number): void }>()
const { n, classes } = createNamespace('pagination')
const text = usePaginationLocale()
const draft = ref<string | undefined>(
  props.draftCache && props.draftCache.page === props.current ? props.draftCache.text : undefined,
)
watch(
  () => props.current,
  () => {
    draft.value = undefined
  },
)
const updateDraft = (next: string) => {
  draft.value = next
  if (props.draftCache) {
    props.draftCache.page = props.current
    props.draftCache.text = next
  }
}
const reset = () => {
  draft.value = undefined
  if (props.draftCache) {
    props.draftCache.page = props.current
    props.draftCache.text = undefined
  }
}
let committing = false
async function commit() {
  if (props.disabled || committing || props.isMigrating() || draft.value === undefined) {
    return
  }
  const raw = draft.value.trim()
  if (!/^\d+$/.test(raw) || !Number.isFinite(Number(raw))) {
    reset()
    return
  }
  committing = true
  const page = getLegalPage(Number(raw), { min: 1, max: props.pages })
  if (page !== props.current) {
    emit('change', page)
  }
  await nextTick()
  reset()
  committing = false
}
</script>
<template>
  <span :class="classes(n('jumper'), [simple, n('jumper--simple')])">
    <span v-if="!simple" :class="n('jumper-prepend')"
      ><slot name="jumper-prepend">{{ text.goto }}</slot></span
    >
    <PaginationInput
      :model-value="draft ?? String(current)"
      :class="n('input')"
      :size="size"
      :disabled="disabled || !pages"
      :label="text.goto"
      @update:model-value="updateDraft"
      @commit="commit"
    />
    <span v-if="$slots['jumper-append']" :class="n('jumper-append')"><slot name="jumper-append" /></span>
    <span v-if="simple" :class="n('page-count')">/ {{ pages }}</span>
  </span>
</template>
