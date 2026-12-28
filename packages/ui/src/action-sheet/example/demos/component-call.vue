<script setup>
import { reactive, ref } from 'vue'
import { ActionSheet, Message } from '@maple-design/ui-vue'

const rawActions = [
  {
    name: '选项 01',
    icon: 'user-circle-fill',
  },
  {
    name: '选项 02',
    icon: 'notebook',
  },
  {
    name: '选项 03',
    icon: 'wifi',
  },
]
const rawDisabledActions = [
  {
    name: '选项 01',
    icon: 'user-circle-fill',
  },
  {
    name: '选项 02',
    icon: 'notebook',
  },
  {
    name: '选项 03',
    icon: 'wifi',
    disabled: true,
  },
]
const rawCustomStyleActions = [
  {
    name: '选项 01',
    icon: 'user-circle-fill',
    color: 'var(--mp-sys-color-status-success)',
  },
  {
    name: '选项 02',
    icon: 'notebook',
    color: 'var(--mp-sys-color-status-warning)',
  },
  {
    name: '选项 03',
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
    title: '选择一个你喜欢的吧',
  })
  action !== 'close' && Message(`${'您选择的是:'}${action.name}`)
}
async function customActionStyles() {
  const action = await ActionSheet({
    actions: rawCustomStyleActions,
  })

  action !== 'close' && Message(`${'您选择的是:'}${action.name}`)
}
function disableCloseOnClickAction() {
  ActionSheet({
    actions: [
      {
        name: '选项 01',
        icon: 'user-circle-fill',
      },
      {
        name: '选项 02',
        icon: 'notebook',
      },
      {
        name: '选项 03',
        icon: 'wifi',
      },
    ],
    closeOnClickAction: false,
    onSelect: (action) => Message(`${'您选择的是:'}${action.name}`),
  })
}
function handleSelect(action) {
  Message(`${'您选择的是:'}${action.name}`)
}
</script>

<template>
  <mp-space direction="column" :size="['3vmin', '4vmin']">
    <mp-button status="warning" block @click="open = true">基本使用</mp-button>
    <mp-button status="warning" block @click="show1 = true">修改标题</mp-button>
    <mp-button status="warning" block @click="show2 = true">禁用选项</mp-button>
    <mp-button status="warning" block @click="show3 = true">禁用点击选项时关闭动作面板</mp-button>
    <mp-button status="warning" block @click="show4 = true">自定义选项样式</mp-button>
  </mp-space>

  <mp-action-sheet v-model:open="open" :actions="actions" @select="handleSelect" />
  <mp-action-sheet v-model:open="show1" title="选择一个你喜欢的吧" :actions="actions" @select="handleSelect" />
  <mp-action-sheet v-model:open="show2" :actions="disabledActions" @select="handleSelect" />
  <mp-action-sheet v-model:open="show3" :close-on-click-action="false" :actions="actions" @select="handleSelect" />
  <mp-action-sheet v-model:open="show4" :actions="customStyleActions" @select="handleSelect" />
</template>
