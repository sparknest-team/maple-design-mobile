<script setup>
import { reactive, ref } from 'vue'
import { Dialog, Message } from '@maple-design/ui-vue'

const formOpen = ref(false)
const formRef = ref(null)
const formData = reactive({ name: '', email: '' })
async function formBeforeClose({ action }, done) {
  if (action !== 'confirm') {
    done()
    return
  }

  const errors = await formRef.value?.validate()
  if (!errors) {
    done()
    Message.success('Form submitted successfully')
  }
}
</script>

<template>
  <mp-button status="warning" block @click="formOpen = true">Dialog form</mp-button>
  <mp-dialog v-model:open="formOpen" title="Dialog form" :before-close="formBeforeClose">
    <mp-form ref="formRef" :model="formData">
      <mp-form-item field="name" label="Name" :rules="[(value) => !!value || 'This field is required']">
        <mp-input v-model="formData.name" placeholder="Enter a name" />
      </mp-form-item>
      <mp-form-item field="email" label="Email" :rules="[(value) => !!value || 'This field is required']">
        <mp-input v-model="formData.email" type="email" placeholder="Enter your email" />
      </mp-form-item>
    </mp-form>
  </mp-dialog>
</template>

<style lang="less" scoped>
.mp-button {
  margin-bottom: 11px;
}

.dialog-demo__footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 12px 12px;
}

:deep(.dialog-demo__body--custom) {
  font-weight: 500;
}

.dialog-demo__body-content {
  padding: 16px 20px;
}
</style>
