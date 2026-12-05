<script setup>
import { h, onBeforeUnmount, resolveComponent } from 'vue'
import { Message } from '@maple-design/ui-vue'

function createMessage(type) {
  if (type === 'time') {
    Message({
      content: 'This is a notification',
      duration: 1000,
    })
  }

  if (type === 'position') {
    Message({
      content: 'This is a notification',
      position: 'bottom',
    })
  }

  if (type === 'icon') {
    Message.info({
      content: 'This is a notification',
      icon: () => h(resolveComponent('MIconHeart'), { style: { paddingRight: '12px' } }),
    })
  }

  if (type === 'action') {
    const customMessage = Message({
      content: 'Hello, Maple',
      action: () =>
        h(
          resolveComponent('MpButton'),
          { size: 'sm', status: 'primary', onClick: () => customMessage.close() },
          { default: () => 'Close' },
        ),
    })
  }

  if (type === 'closable') {
    Message({
      content: 'This is a notification',
      closable: true,
      duration: 0,
    })
  }

  if (type === 'update') {
    Message.info({
      id: 'demo-update',
      content: 'Updating...',
      duration: 0,
      resetOnUpdate: true,
    })

    setTimeout(() => {
      Message.success({
        id: 'demo-update',
        content: 'Updated',
        duration: 2000,
        resetOnUpdate: true,
      })
    }, 1000)
  }

  if (type === 'loading') {
    const message = Message.loading('Waiting...')
    setTimeout(() => {
      message.close()
      Message.success('Loaded')
    }, 2000)
  }

  if (!type) {
    Message('This is a notification')
  }
}
function openMultiple() {
  const message1 = Message('Message 1')
  Message.success('Message 2')
  Message.warning('Message 3')

  setTimeout(() => {
    message1.close()
  }, 1000)
}
onBeforeUnmount(() => {
  Message.clear()
})
</script>

<template>
  <mp-space direction="column" :size="['3vmin', '4vmin']">
    <mp-button status="warning" block @click="createMessage()">Basic usage</mp-button>
    <mp-button status="warning" block @click="createMessage('icon')">Custom icon</mp-button>
    <mp-button status="warning" block @click="createMessage('position')">Position</mp-button>
    <mp-button status="warning" block @click="createMessage('time')">Display duration</mp-button>
    <mp-button status="warning" block @click="createMessage('closable')">closable</mp-button>
    <mp-button status="warning" block @click="createMessage('update')">Update content</mp-button>
    <mp-button status="warning" block @click="createMessage('loading')">Loading Persistent</mp-button>
    <mp-button status="warning" block @click="openMultiple">Multiple instances</mp-button>
    <mp-button status="warning" block @click="createMessage('action')">Custom action</mp-button>
  </mp-space>
</template>
