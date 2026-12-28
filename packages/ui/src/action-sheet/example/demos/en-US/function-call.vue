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
async function createBasic() {
  const action = await ActionSheet({ actions: rawActions })

  action !== 'close' && Message(`${'Selected: '}${action.name}`)
}
async function modifyTitle() {
  const action = await ActionSheet({
    actions: rawActions,
    title: 'Choose an item',
  })
  action !== 'close' && Message(`${'Selected: '}${action.name}`)
}
async function disableAction() {
  const action = await ActionSheet({
    actions: rawDisabledActions,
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
</script>

<template>
  <mp-space direction="column" :size="['3vmin', '4vmin']">
    <mp-button status="primary" block @click="createBasic">Open sheet</mp-button>
    <mp-button status="primary" block @click="modifyTitle">Custom title</mp-button>
    <mp-button status="primary" block @click="disableAction">Disabled item</mp-button>
    <mp-button status="primary" block @click="disableCloseOnClickAction"
      >Keep the sheet open after selecting
    </mp-button>
    <mp-button status="primary" block @click="customActionStyles">Custom item styles</mp-button>
  </mp-space>
</template>
