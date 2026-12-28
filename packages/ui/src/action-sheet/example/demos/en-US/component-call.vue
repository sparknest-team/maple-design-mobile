<script setup>
import { reactive, ref } from 'vue'
import { ActionSheet, Message } from '@maple-design/ui-vue'

const rawActions = [
  {
    name: 'Item 01',
    icon: 'user-circle-fill',
  },
  {
    name: 'Item 02',
    icon: 'notebook',
  },
  {
    name: 'Item 03',
    icon: 'wifi',
  },
]
const rawDisabledActions = [
  {
    name: 'Item 01',
    icon: 'user-circle-fill',
  },
  {
    name: 'Item 02',
    icon: 'notebook',
  },
  {
    name: 'Item 03',
    icon: 'wifi',
    disabled: true,
  },
]
const rawCustomStyleActions = [
  {
    name: 'Item 01',
    icon: 'user-circle-fill',
    color: 'var(--mp-sys-color-status-success)',
  },
  {
    name: 'Item 02',
    icon: 'notebook',
    color: 'var(--mp-sys-color-status-warning)',
  },
  {
    name: 'Item 03',
    icon: 'wifi',
    color: 'var(--mp-sys-color-status-info)',
  },
]
const actions = reactive(rawActions)
const disabledActions = reactive(rawDisabledActions)
const customStyleActions = reactive(rawCustomStyleActions)
const open = ref(false)
const show1 = ref(false)
const show2 = ref(false)
const show3 = ref(false)
const show4 = ref(false)
async function modifyTitle() {
  const action = await ActionSheet({
    actions: rawActions,
    title: 'Choose an item',
  })
  action !== 'close' && Message(`${'Selected: '}${action.name}`)
}
async function customActionStyles() {
  const action = await ActionSheet({
    actions: rawCustomStyleActions,
  })

  action !== 'close' && Message(`${'Selected: '}${action.name}`)
}
function disableCloseOnClickAction() {
  ActionSheet({
    actions: [
      {
        name: 'Item 01',
        icon: 'user-circle-fill',
      },
      {
        name: 'Item 02',
        icon: 'notebook',
      },
      {
        name: 'Item 03',
        icon: 'wifi',
      },
    ],
    closeOnClickAction: false,
    onSelect: (action) => Message(`${'Selected: '}${action.name}`),
  })
}
function handleSelect(action) {
  Message(`${'Selected: '}${action.name}`)
}
</script>

<template>
  <mp-space direction="column" :size="['3vmin', '4vmin']">
    <mp-button status="warning" block @click="open = true">Open sheet</mp-button>
    <mp-button status="warning" block @click="show1 = true">Custom title</mp-button>
    <mp-button status="warning" block @click="show2 = true">Disabled item</mp-button>
    <mp-button status="warning" block @click="show3 = true">Keep the sheet open after selecting</mp-button>
    <mp-button status="warning" block @click="show4 = true">Custom item styles</mp-button>
  </mp-space>

  <mp-action-sheet v-model:open="open" :actions="actions" @select="handleSelect" />
  <mp-action-sheet v-model:open="show1" title="Choose an item" :actions="actions" @select="handleSelect" />
  <mp-action-sheet v-model:open="show2" :actions="disabledActions" @select="handleSelect" />
  <mp-action-sheet v-model:open="show3" :close-on-click-action="false" :actions="actions" @select="handleSelect" />
  <mp-action-sheet v-model:open="show4" :actions="customStyleActions" @select="handleSelect" />
</template>
