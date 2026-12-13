<script setup>
import { reactive, ref } from 'vue'
import { Dialog, Message } from '@maple-design/ui-vue'

const demoText = {
  functionCall: 'Function call',
  basicUsage: 'Basic usage',
  modifyTitle: 'Custom title',
  updateDialog: 'Live update',
  hideButton: 'Hide button',
  handleUserBehavior: 'Handle user actions',
  asyncClose: 'Asynchronous close',
  confirmDialog: 'Confirmation dialog',
  alertDialog: 'Alert Dialog',
  openDialog: 'Open dialog',
  typeIcon: 'Message',
  formDialog: 'Dialog form',
  name: 'Name',
  email: 'Email',
  namePlaceholder: 'Enter a name',
  emailPlaceholder: 'Enter your email',
  requiredField: 'This field is required',
  formSubmitted: 'Form submitted successfully',
  confirmBox: 'Confirmation popup',
  dangerConfirm: 'Confirm destructive action',
  delete: 'Remove',
  componentCall: 'Component invocation',
  customFooter: 'Custom bottom content',
  close: 'Close',
  cancel: 'Cancel',
  confirm: 'Confirm',
  customButtonText: 'Customize button text',
  continue: 'Continue',
  exit: 'Exit',
  buttonLoading: 'Button Loading',
  advancedProps: 'Advanced usage',
  customWidth: 'Custom width',
  hideFooter: 'Hidden Footer',
  hideTitle: 'Hide title',
  customBody: 'Custom body',
  unmountOnClose: 'Unmount on close',
  simpleDialog: 'Simple dialog',
  draggableDialog: 'Draggable dialog',
  fullscreenDialog: 'Full-screen dialog',
  layout: 'Layout',
  longContent: 'Long content',
  longContentMessage: 'Long content scrolls while the title and actions stay visible.',
  title: 'Orchid Pavilion Preface',
  message: 'Calligraphy practice Flowing brushwork',
  confirmTitle: 'Confirm action',
  confirmMessage: 'Proceed with this action??',
  dangerTitle: 'Destructive action',
  dangerMessage: 'Deletion is permanent. Continue??',
  customSlots: 'Custom slot',
  typeLabelInfo: 'Info',
  typeLabelSuccess: 'Success',
  typeLabelWarning: 'Warning',
  typeLabelError: 'Error',
  typeTitleInfo: 'Information',
  typeTitleSuccess: 'Success message',
  typeTitleWarning: 'Warning',
  typeTitleError: 'Error message',
  typeMessageInfo: 'This is an informational message.',
  typeMessageSuccess: 'Action completed.',
  typeMessageWarning: 'Confirm before continuing.',
  typeMessageError: 'Something went wrong. Try again later.',
}

const typeOpen = ref(false)
const dialogStatus = ref('info')
const dialogMethods = ['info', 'success', 'warning', 'error']
function typeText(prefix, methodOrStatus) {
  const normalized = methodOrStatus === 'danger' ? 'error' : methodOrStatus
  const key = `${prefix}${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}`
  return demoText[key] ?? String(key)
}
function openType(method) {
  Dialog[method]({
    title: typeText('typeTitle', method),
    message: typeText('typeMessage', method),
  })
}
function openComponentStatus(status) {
  dialogStatus.value = status
  typeOpen.value = true
}
</script>

<template>
  <mp-button v-for="method in dialogMethods" :key="method" status="primary" block @click="openType(method)">
    {{ typeText('typeLabel', method) }}
  </mp-button>
  <mp-button status="warning" block @click="openComponentStatus('warning')"> Component invocation </mp-button>
  <mp-dialog
    v-model:open="typeOpen"
    :status="dialogStatus"
    :title="typeText('typeTitle', dialogStatus)"
    :message="typeText('typeMessage', dialogStatus)"
    @click-overlay="Message.info('click-overlay')"
  />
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
