<script setup lang="ts">
import { imagePreview } from '@maple-design/ui-vue'

const images = ['/cat.jpg', '/cat2.jpg']
let handle: { next: () => void; close: () => void } | undefined

function previewSingle() {
  imagePreview(images[0])
}

function previewMultiple() {
  handle = imagePreview({ images, modelValue: 1 })
}

function next() {
  handle?.next()
}

function close() {
  handle?.close()
}
</script>

<template>
  <mp-space :size="12" wrap>
    <mp-button status="primary" size="sm" @click="previewSingle">Preview one image</mp-button>
    <mp-button status="primary" size="sm" @click="previewMultiple">Preview multiple images</mp-button>
    <mp-button size="sm" @click="next">Next image</mp-button>
    <mp-button size="sm" @click="close">Close</mp-button>
  </mp-space>
</template>
