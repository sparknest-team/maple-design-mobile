<template>
  <div v-if="multiple && editor" :class="n()">
    <div v-if="!mobile || !hasFooter" :class="n('summary')">
      <component :is="selectedToggle" v-if="mobile" />
      <span v-else role="status">{{ countText }}</span>
    </div>
    <Popup
      v-if="mobile && showSelected"
      :id="detailsId"
      :aria-label="countText"
      :open="showSelected"
      :popup-container="host?.popupContainer"
      placement="bottom"
      :overlay-closable="!host?.pending"
      :esc-to-close="!host?.pending"
      :swipe-to-close="!host?.pending"
      @update:open="showSelected = $event"
    >
      <EditorPanel
        :title="countText"
        :popup-container="host?.popupContainer"
        :clearable="host?.clearable"
        :pending="host?.pending"
        :disabled="disabled || host?.disabled"
        :error="host?.error"
        need-confirm
        @clear="host?.clear($event)"
        @confirm="host ? host.confirm($event) : (showSelected = false)"
        @cancel="showSelected = false"
      >
        <ul :class="n('details')" :aria-label="countText">
          <li v-for="item in items" :key="item.key" :class="n('item')">
            <span :class="n('label')"
              ><slot name="label" :item="item"><Label :value="item.label" /></slot
            ></span>
            <button
              type="button"
              :class="n('remove')"
              :disabled="disabled || item.closable === false"
              :aria-label="`${texts.selectionRemove.value} ${item.text ?? labelText(item)}`"
              @click="$emit('remove', item.key)"
            >
              ×
            </button>
          </li>
          <li v-if="!items.length" :class="n('empty')">{{ texts.selectionEmpty.value }}</li>
        </ul>
      </EditorPanel>
    </Popup>
    <div v-if="!mobile && items.length" :class="n('tags')" :aria-label="countText">
      <span v-for="item in items" :key="item.key" :class="n('tag')">
        <span :class="n('label')"
          ><slot name="label" :item="item"><Label :value="item.label" /></slot
        ></span>
        <button
          type="button"
          :class="n('remove')"
          :disabled="disabled || item.closable === false"
          :aria-label="`${texts.selectionRemove.value} ${item.text ?? labelText(item)}`"
          @click="$emit('remove', item.key)"
        >
          ×
        </button>
      </span>
    </div>
    <div :class="n('options')"><slot /></div>
  </div>
  <slot v-else />
</template>
<script setup lang="ts">
import { computed, h, inject, onBeforeUnmount, provide, ref, watch, type VNodeChild } from 'vue'
import { createNamespace } from '../../utils/components'
import { useId } from '../../utils/vue-compat'
import Popup from '../../popup'
import EditorPanel from '../field-presentation/EditorPanel.vue'
import Button from '../../button/base'
import { editorAuxiliaryActions, editorSelectionActions } from '../field-presentation/editor-actions'
import { useFieldTexts } from '../field-presentation/texts'
import { selectionEditorSurface, selectionListStyle, type SelectedOptionItem } from './context'
import { mobile } from './platform'

defineOptions({ name: createNamespace('selected-options').name })
const props = defineProps<{
  open?: boolean
  multiple?: boolean
  items: SelectedOptionItem[]
  disabled?: boolean
  limit?: number
}>()
defineEmits<{ remove: [key: string | number | symbol] }>()
const { n } = createNamespace('selected-options')
const texts = useFieldTexts()
const showSelected = ref(false)
const detailsId = useId()
watch(
  () => props.open,
  (open) => {
    if (open === false) {
      showSelected.value = false
    }
  },
)
const countText = computed(
  () =>
    (texts.selectionCount.value ?? '{count}').replace('{count}', String(props.items.length)) +
    (props.limit ? ` / ${props.limit}` : ''),
)
const labelText = (item: SelectedOptionItem) =>
  typeof item.label === 'string' || typeof item.label === 'number' ? String(item.label) : String(item.key)
const Label = (labelProps: { value?: VNodeChild }) => labelProps.value
const editor = inject(selectionEditorSurface, undefined)
const footerActions = inject(editorAuxiliaryActions, undefined)
const host = inject(editorSelectionActions, undefined)
const hasFooter = Boolean(footerActions)
const selectedToggle = () =>
  h(
    Button,
    {
      class: n('toggle'),
      variant: 'text',
      size: 'sm',
      'aria-haspopup': 'dialog',
      'aria-expanded': showSelected.value,
      'aria-controls': showSelected.value ? detailsId : undefined,
      onClick: () => {
        showSelected.value = true
      },
    },
    () => h('span', { role: 'status' }, countText.value),
  )

// 只有当「是否提供 footer 切换按钮」这个布尔状态真正变化时才写入共享 ref。
// 之前用 watchEffect + onCleanup 每次重跑都先置 undefined 再写回同一个函数，
// 在面板里会与 EditorPanel 的重渲染互相触发，最终撞上 <MpPopup> 的递归更新上限。
const canToggleFooter = computed(() => Boolean(footerActions && editor && mobile && props.multiple))
watch(
  canToggleFooter,
  (enabled) => {
    if (!footerActions) {
      return
    }
    footerActions.value = enabled ? selectedToggle : undefined
  },
  { immediate: true },
)
onBeforeUnmount(() => {
  if (footerActions && footerActions.value === selectedToggle) {
    footerActions.value = undefined
  }
})
provide(selectionListStyle, !mobile || Boolean(editor))
</script>
