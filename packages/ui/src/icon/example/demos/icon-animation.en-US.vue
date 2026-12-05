<script setup lang="ts">
import { getCurrentInstance, ref } from 'vue'
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheckCircle,
  IconInfoCircle,
  IconRefresh,
  IconSearch,
} from '@maple-design/icons-vue'

const iconName = ref('arrow-left')
const app = getCurrentInstance()?.appContext.app
const icons = { IconArrowLeft, IconArrowRight, IconCheckCircle, IconInfoCircle, IconRefresh, IconSearch }
for (const [name, component] of Object.entries(icons)) {
  if (app && !app.component(name)) {
    app.component(name, component)
  }
}
function toggle() {
  iconName.value = iconName.value === 'arrow-left' ? 'arrow-right' : 'arrow-left'
}
</script>
<template>
  <p>
    name is a registered icon name. This example provides arrow-left, arrow-right, check-circle, info-circle, refresh,
    search; Default slot content takes precedence.
  </p>
  <div class="icon-name-demo">
    <mp-space wrap align="center" :size="24">
      <mp-button @click="toggle">Change icon</mp-button>
      <mp-icon :name="iconName" :size="32" :transition="300" />
    </mp-space>
  </div>
</template>
