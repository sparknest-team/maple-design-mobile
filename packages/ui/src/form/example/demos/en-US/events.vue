<script setup>
import { reactive, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const formData = reactive({ username: '', password: '' })
const result = ref('Not submitted')
const handleSubmit = ({ errors }) => {
  result.value = errors ? 'Invalid' : 'Valid'
  Message(`Submit: ${errors ? 'invalid' : 'valid'}`)
}
const handleReset = () => {
  result.value = 'Reset'
  Message('Form reset')
}
</script>

<template>
  <mp-form edit-mode="direct" :model="formData" @submit="handleSubmit" @reset="handleReset">
    <mp-space direction="column" align="stretch" :size="[14, 0]">
      <mp-form-item field="username" :rules="[(value) => !!value || 'Username is required']">
        <mp-input v-model="formData.username" edit-mode="direct" placeholder="Username" />
      </mp-form-item>
      <mp-form-item field="password" :rules="[(value) => !!value || 'Password is required']">
        <mp-input v-model="formData.password" edit-mode="direct" type="password" placeholder="Password" />
      </mp-form-item>
      <mp-space>
        <mp-button status="primary" html-type="submit">Submit</mp-button>
        <mp-button html-type="reset">Reset</mp-button>
      </mp-space>
    </mp-space>
  </mp-form>
  <p role="status">Submit result: {{ result }}</p>
  <pre class="form-model-output">{{ formData }}</pre>
</template>

<style scoped>
.form-model-output {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  max-height: 240px;
  margin: 0;
  padding: 12px;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--mp-doc-scroll-thumb, var(--mp-sys-color-border-default)) transparent;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  border-radius: 6px;
  background: var(--mp-sys-color-surface-muted);
  color: var(--mp-sys-color-content-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.form-model-output::-webkit-scrollbar-thumb {
  background: var(--mp-doc-scroll-thumb, var(--mp-sys-color-border-default));
}
.form-model-output::-webkit-scrollbar-thumb:active {
  background: var(--mp-doc-scroll-thumb-active, var(--mp-sys-color-border-emphasis));
}
.form-model-output::-webkit-scrollbar-track,
.form-model-output::-webkit-scrollbar-track-piece {
  background: transparent;
}
</style>
