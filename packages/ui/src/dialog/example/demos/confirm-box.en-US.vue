<script setup>
import { reactive, ref } from 'vue'
import { Dialog, Message } from '@maple-design/ui-vue'

const confirmOpen = ref(false)
const actions = {
  confirm: () => Message.success('confirm'),
  cancel: () => Message.error('cancel'),
  close: () => Message.info('close'),
}
async function createConfirm() {
  const action = await Dialog.confirm({
    title: 'Confirm action',
    message: 'Proceed with this action??',
  })
  action && actions[action]?.()
}
async function createDangerConfirm() {
  const action = await Dialog.confirm({
    title: 'Destructive action',
    message: 'Deletion is permanent. Continue??',
    confirmButtonText: 'Remove',
    confirmButtonProps: { variant: 'default', status: 'danger' },
  })
  action && actions[action]?.()
}
</script>

<template>
  <mp-button status="primary" block @click="createConfirm">Confirmation dialog</mp-button>
  <mp-button status="danger" block @click="createDangerConfirm">Confirm destructive action</mp-button>
  <mp-button status="warning" block @click="confirmOpen = true">Component invocation</mp-button>
  <mp-dialog v-model:open="confirmOpen" status="warning" title="Confirm action" message="Proceed with this action??" />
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
