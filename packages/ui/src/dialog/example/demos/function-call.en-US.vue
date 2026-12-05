<script setup>
import { Dialog, Message } from '@maple-design/ui-vue'

const actions = {
  confirm: () => Message.success('confirm'),
  cancel: () => Message.error('cancel'),
  close: () => Message.info('close'),
}
function createBasic() {
  Dialog.open('Calligraphy practice Flowing brushwork')
}
async function createAction() {
  const action = await Dialog.open('Calligraphy practice Flowing brushwork')
  action && actions[action]?.()
}
function createAndUpdate() {
  const instance = Dialog.open({
    title: 'Open dialog',
    message: 'Calligraphy practice Flowing brushwork',
  })
  setTimeout(() => instance.update({ title: 'Custom title' }), 600)
}
function hideButtons() {
  Dialog.open({
    message: 'Calligraphy practice Flowing brushwork',
    confirmButton: false,
    cancelButton: false,
  })
}
function createOpen() {
  Dialog.open({
    title: 'Orchid Pavilion Preface',
    message: 'Calligraphy practice Flowing brushwork',
    onConfirm: () => Message.success('confirm'),
  })
}
</script>

<template>
  <mp-button status="primary" block @click="createBasic">Basic usage</mp-button>
  <mp-button status="primary" block @click="createOpen">Open dialog</mp-button>
  <mp-button status="primary" block @click="createAndUpdate">Live update</mp-button>
  <mp-button status="primary" block @click="createAction">Handle user actions</mp-button>
  <mp-button status="primary" block @click="hideButtons">Hide button</mp-button>
</template>

<style lang="less" scoped>
.mp-button {
  margin-bottom: 11px;
}

.dialog-demo__footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 12px 12px;
}

:deep(.dialog-demo__body--custom) {
  font-weight: 500;
}

.dialog-demo__body-content {
  padding: 16px 20px;
}
</style>
