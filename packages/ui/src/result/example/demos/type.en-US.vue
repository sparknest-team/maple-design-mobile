<script setup>
import { ref } from 'vue'

const success = ref(false)
const error = ref(false)
const info = ref(false)
const warning = ref(false)
const question = ref(false)
const empty = ref(false)
</script>

<template>
  <mp-space direction="column" size="lg">
    <mp-button status="success" block @click="success = true">Success</mp-button>
    <mp-button status="warning" block @click="warning = true">Warning</mp-button>
    <mp-button status="info" block @click="info = true">Information</mp-button>
    <mp-button status="danger" block @click="error = true">Error</mp-button>
    <mp-button color="var(--mp-result-question-color)" text-color="#fff" block @click="question = true">
      Question
    </mp-button>
    <mp-button color="var(--mp-result-empty-color)" text-color="#fff" block @click="empty = true">
      Empty value
    </mp-button>
  </mp-space>

  <mp-popup v-model:open="success" unstyled>
    <mp-result class="result" status="success" title="Success" subtitle="Hello~ This description explains the result.~">
      <template #extra>
        <mp-button status="success" @click="success = false">Got it</mp-button>
      </template>
    </mp-result>
  </mp-popup>

  <mp-popup v-model:open="error" unstyled>
    <mp-result class="result" status="danger" title="Error" subtitle="Hello~ This description explains the result.~">
      <template #extra>
        <mp-button status="danger" @click="error = false">Got it</mp-button>
      </template>
    </mp-result>
  </mp-popup>

  <mp-popup v-model:open="warning" unstyled>
    <mp-result class="result" status="warning" title="Warning" subtitle="Hello~ This description explains the result.~">
      <template #extra>
        <mp-button status="warning" @click="warning = false">Got it</mp-button>
      </template>
    </mp-result>
  </mp-popup>

  <mp-popup v-model:open="info" unstyled>
    <mp-result
      class="result"
      status="info"
      title="Information"
      subtitle="Hello~ This description explains the result.~"
    >
      <template #extra>
        <mp-button status="info" @click="info = false">Got it</mp-button>
      </template>
    </mp-result>
  </mp-popup>

  <mp-popup v-model:open="question" unstyled>
    <mp-result
      class="result"
      status="question"
      title="Question"
      subtitle="Hello~ This description explains the result.~"
    >
      <template #extra>
        <mp-button color="var(--mp-result-question-color)" text-color="#fff" @click="question = false"
          >Got it
        </mp-button>
      </template>
    </mp-result>
  </mp-popup>

  <mp-popup v-model:open="empty" unstyled>
    <mp-result
      class="result"
      status="empty"
      title="Empty value"
      subtitle="Hello~ This description explains the result.~"
    >
      <template #extra>
        <mp-button color="var(--mp-result-empty-color)" text-color="#fff" @click="empty = false">Got it </mp-button>
      </template>
    </mp-result>
  </mp-popup>
</template>

<style scoped>
.result {
  width: 75vmin;
}
</style>
