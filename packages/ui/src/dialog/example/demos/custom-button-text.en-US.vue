<script setup>
import { reactive, ref } from 'vue'

const customTextOpen = ref(false)
</script>

<template>
  <mp-button status="warning" block @click="customTextOpen = true">Customize button text</mp-button>
  <mp-dialog
    v-model:open="customTextOpen"
    title="Orchid Pavilion Preface"
    message="Calligraphy practice Flowing brushwork"
    confirm-button-text="Continue"
    cancel-button-text="Exit"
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
