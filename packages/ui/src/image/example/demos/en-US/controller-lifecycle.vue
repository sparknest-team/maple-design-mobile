<script setup>
import { ref } from 'vue'

const open = ref(false)
const active = ref(true)
const source = ref('/cat.jpg')
const presses = ref(0)
const switchSource = () => {
  source.value = source.value === '/cat.jpg' ? '/cat2.jpg' : '/cat.jpg'
}
</script>
<template>
  <div>
    <mp-button @click="open = true">Open / Open</mp-button>
    <mp-button @click="active = !active">Activate / Deactivate and reactivate</mp-button>
    <p>Long presses / Long-press notification: {{ presses }}. Cancel or deactivate; old input must not replay.</p>
    <KeepAlive>
      <mp-image-preview
        v-if="active"
        v-model:open="open"
        :src="source"
        interaction="touch"
        :keyboard="true"
        @long-press="presses++"
      >
        <template #actions>
          <mp-image-preview-action name="Switch source / Change image" @click="switchSource"
            >Change image</mp-image-preview-action
          >
          <mp-image-preview-action name="Deactivate / Deactivate" @click="active = false"
            >Deactivate</mp-image-preview-action
          >
        </template>
      </mp-image-preview>
    </KeepAlive>
  </div>
</template>
