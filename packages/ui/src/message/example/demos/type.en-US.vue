<script setup>
import { onBeforeUnmount } from 'vue'
import { Message } from '@maple-design/ui-vue'

function create(type) {
  const text = type === 'loading' ? 'Waiting...' : 'This is a notification'
  const message = Message[type](text)

  if (type === 'loading') {
    setTimeout(() => {
      message.close()
      Message.success('Loaded')
    }, 2000)
  }
}
onBeforeUnmount(() => {
  Message.clear()
})
</script>

<template>
  <mp-space direction="column" :size="['3vmin', '4vmin']">
    <mp-button status="success" block @click="create('success')">Success</mp-button>
    <mp-button status="warning" block @click="create('warning')">Warning</mp-button>
    <mp-button status="info" block @click="create('info')">Information</mp-button>
    <mp-button status="danger" block @click="create('error')">Error</mp-button>
    <mp-button status="primary" block @click="create('loading')">Load</mp-button>
    <mp-button status="default" block @click="Message('Standard message')">Normal</mp-button>
  </mp-space>
</template>
