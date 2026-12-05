<script setup>
import { Dialog } from '@maple-design/ui-vue'

let confirming = false

async function beforeClose({ position }) {
  if (confirming) {
    return false
  }
  if (position !== 'right') {
    return true
  }

  confirming = true
  try {
    const action = await Dialog.confirm({ title: 'Confirm removal?' })
    return action === 'confirm'
  } finally {
    confirming = false
  }
}
</script>

<template>
  <mp-swipe-cell :before-close="beforeClose">
    <mp-cell title="Confirm before deleting" border />
    <template #right>
      <mp-button status="danger" style="height: 100%; border-radius: 0">Remove</mp-button>
    </template>
  </mp-swipe-cell>
</template>
