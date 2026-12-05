<script setup lang="ts">
import { defineComponent, getCurrentInstance, h, onBeforeUnmount, ref, shallowRef } from 'vue'
import { Button, Dialog, Input } from '@maple-design/ui-vue'

const ServiceContainerContent = defineComponent({
  emits: ['move'],
  setup(_, { emit }) {
    const draft = ref('Draft')
    const target = ref<'A' | 'B'>('A')
    function move(to: 'A' | 'B') {
      target.value = to
      emit('move', to)
    }
    return () =>
      h('div', [
        h('p', `Current target: ${target.value}`),
        h(Input, {
          modelValue: draft.value,
          editMode: 'direct',
          'aria-label': 'Service draft',
          'onUpdate:modelValue': (value: string) => {
            draft.value = value
          },
        }),
        h('p', 'Moving the same dialog preserves its draft.'),
        ...(['A', 'B'] as const).map((to) => h(Button, { onClick: () => move(to) }, () => `Move to ${to}`)),
      ])
  },
})

const first = ref<HTMLElement>()
const second = ref<HTMLElement>()
const active = shallowRef<ReturnType<typeof Dialog.open>>()
const context = getCurrentInstance()?.appContext
const result = ref('Not opened')
function openSample() {
  if (!first.value) {
    return
  }
  active.value?.close()
  const owned: ReturnType<typeof Dialog.open> = Dialog.open(
    {
      title: 'Service target',
      popupContainer: first.value,
      content: () =>
        h(ServiceContainerContent, {
          onMove(to: 'A' | 'B') {
            const target = to === 'A' ? first.value : second.value
            if (target) {
              owned.update({ popupContainer: target })
            }
          },
        }),
    },
    context,
  )
  active.value = owned
  result.value = 'Opened'
  void owned.then((action) => {
    if (active.value === owned) {
      active.value = undefined
      result.value = String(action)
    }
  })
}
onBeforeUnmount(() => {
  active.value?.close()
  active.value = undefined
})
</script>
<template>
  <mp-space direction="column" :size="16">
    <mp-button @click="openSample">Open in A</mp-button>
    <div ref="first" data-service-target="A" style="min-height: 64px; border: 1px dashed currentColor; padding: 12px">
      Target A
    </div>
    <div ref="second" data-service-target="B" style="min-height: 64px; border: 1px dashed currentColor; padding: 12px">
      Target B
    </div>
    <p role="status">{{ result }}</p>
  </mp-space>
</template>
