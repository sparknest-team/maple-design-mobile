<script setup lang="ts">
import { ref } from 'vue'

const active = ref(true)
const open = ref(false)
const current = ref(1)
const loop = ref(true)
const images = ref(['/cat.jpg', '/cat2.jpg'])
function replaceImages() {
  images.value = [...images.value].reverse()
}
</script>
<template>
  <div>
    <mp-button @click="open = true">Open / Open</mp-button>
    <mp-button @click="active = !active">Activate / Deactivate and reactivate</mp-button>
    <mp-button @click="loop = !loop">Loop / Loop</mp-button>
    <mp-button @click="replaceImages">Replace images / Replace images</mp-button>
    <p>
      Current / Active: {{ current }}. Navigate across the loop edge; deactivate, close or replace images. Old work must
      not replay.
    </p>
    <KeepAlive>
      <mp-image-preview-group v-if="active" v-model:open="open" v-model="current" :images="images" :loop="loop">
        <template #actions>
          <mp-image-preview-action name="Replace images / Change image" @click="replaceImages"
            >Change image</mp-image-preview-action
          >
          <mp-image-preview-action name="Deactivate / Deactivate" @click="active = false"
            >Deactivate</mp-image-preview-action
          >
        </template>
      </mp-image-preview-group>
    </KeepAlive>
  </div>
</template>
