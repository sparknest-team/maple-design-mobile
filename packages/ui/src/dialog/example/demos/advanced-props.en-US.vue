<script setup>
import { reactive, ref } from 'vue'

const hideFooterOpen = ref(false)
const hideTitleOpen = ref(false)
const customBodyOpen = ref(false)
const unmountOpen = ref(false)
</script>

<template>
  <mp-button status="warning" block @click="hideFooterOpen = true">Hidden Footer</mp-button>
  <mp-dialog
    v-model:open="hideFooterOpen"
    status="info"
    :footer="false"
    title="Orchid Pavilion Preface"
    message="Calligraphy practice Flowing brushwork"
  />
  <mp-button status="warning" block @click="hideTitleOpen = true">Hide title</mp-button>
  <mp-dialog
    v-model:open="hideTitleOpen"
    status="warning"
    hide-title
    aria-label="Orchid Pavilion Preface"
    message="Calligraphy practice Flowing brushwork"
  />
  <mp-button status="warning" block @click="customBodyOpen = true">Custom body</mp-button>
  <mp-dialog
    v-model:open="customBodyOpen"
    status="info"
    title="Orchid Pavilion Preface"
    message-align="center"
    body-class="dialog-demo__body--custom"
    :body-style="{
      padding: 0,
      background: 'rgba(41, 121, 255, 0.08)',
      borderRadius: '8px',
    }"
  >
    <div class="dialog-demo__body-content">Calligraphy practice Flowing brushwork</div>
  </mp-dialog>
  <mp-button status="warning" block @click="unmountOpen = true">Unmount on close</mp-button>
  <mp-dialog
    v-model:open="unmountOpen"
    unmount-on-close
    title="Orchid Pavilion Preface"
    message="Calligraphy practice Flowing brushwork"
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
