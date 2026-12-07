<script setup>
import { reactive, ref } from 'vue'
import { Dialog, Message } from '@maple-design/ui-vue'

const loadingOpen = ref(false)
function buttonLoadingClose({ action }, done) {
  if (action !== 'confirm') {
    done()
    return
  }

  setTimeout(() => {
    done()
    Message.success('confirm')
  }, 1000)
}
function createAsyncClose() {
  Dialog.open({
    message: 'Calligraphy practice Flowing brushwork',
    beforeClose: buttonLoadingClose,
  })
}
</script>

<template>
  <mp-button status="primary" block @click="createAsyncClose">Asynchronous close</mp-button>
  <mp-button status="warning" block @click="loadingOpen = true">Button Loading</mp-button>
  <mp-dialog
    v-model:open="loadingOpen"
    title="Orchid Pavilion Preface"
    message="Calligraphy practice Flowing brushwork"
    :before-close="buttonLoadingClose"
  />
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
