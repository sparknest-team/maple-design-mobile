<script setup>
import { reactive, toRefs } from 'vue'

const shows = reactive({
  show1: false,
  show2: false,
  show3: false,
  show4: false,
  show5: false,
  showCenter: false,
  showClosable: false,
})
const { show1, show2, show3, show4, show5, showCenter, showClosable } = toRefs(shows)
function changeValue(type) {
  shows[type] = !shows[type]
}
</script>

<template>
  <mp-space direction="column" :size="['3vmin', '4vmin']">
    <mp-button status="primary" block @click="changeValue('show1')">Basic usage</mp-button>
    <mp-button status="primary" block @click="changeValue('show3')">Actions</mp-button>
    <mp-button status="primary" block @click="changeValue('show2')">Show at the bottom</mp-button>
    <mp-button status="primary" block @click="changeValue('show4')">Display duration</mp-button>
    <mp-button status="primary" block @click="changeValue('show5')">Custom icon</mp-button>
    <mp-button status="primary" block @click="changeValue('showCenter')">Centered</mp-button>
    <mp-button status="primary" block @click="changeValue('showClosable')">closable</mp-button>
  </mp-space>

  <div class="message-demo">
    <mp-message v-model:open="show1"> This is a notification </mp-message>

    <mp-message v-model:open="show2" position="bottom">
      This is a notification
      <template #action>
        <mp-button status="primary" :elevation="false" size="sm" @click="show2 = false">Close</mp-button>
      </template>
    </mp-message>

    <mp-message v-model:open="show3" :duration="0">
      This is a notification
      <template #action>
        <mp-button status="primary" :elevation="false" size="sm" @click="show3 = false">Close</mp-button>
      </template>
    </mp-message>

    <mp-message v-model:open="show4" :duration="1000"> This message closes after one second. </mp-message>

    <mp-message v-model:open="show5">
      This is a notification
      <template #icon>
        <m-icon-heart />
      </template>
    </mp-message>

    <mp-message v-model:open="showCenter" position="center" :duration="0" closable> Centered message </mp-message>

    <mp-message v-model:open="showClosable" closable :duration="0" status="info"> This is a notification </mp-message>
  </div>
</template>
