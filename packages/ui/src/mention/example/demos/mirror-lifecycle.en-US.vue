<script setup lang="ts">
import { ref } from 'vue'

const active = ref(true)
const mounted = ref(true)
const disabled = ref(false)
const searches = ref(0)
const value = ref('First line\n Second line\n Third row\n@al')
</script>

<template>
  <div>
    <mp-button html-type="button" @click="active = !active">Toggle KeepAlive</mp-button>
    <mp-button html-type="button" @click="mounted = !mounted">Unmount／Mount</mp-button>
    <mp-button html-type="button" @click="disabled = !disabled">Toggle disabled</mp-button>
    <p>
      Search notifications: {{ searches }}.Scroll the text area, then type @al, Deactivate and reactivate, then type to
      check caret alignment.
    </p>
    <KeepAlive v-if="mounted">
      <mp-mention
        v-if="active"
        v-model="value"
        type="textarea"
        :disabled="disabled"
        :options="['alice', 'alex']"
        :rows="3"
        @search="searches++"
      />
    </KeepAlive>
  </div>
</template>
