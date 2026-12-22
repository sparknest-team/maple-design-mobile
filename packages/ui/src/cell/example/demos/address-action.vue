<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const pinned = ref(false)
const spaceOnly = ref(false)

function handleKeydown(event: KeyboardEvent) {
  if (spaceOnly.value && event.key === 'Enter') {
    event.preventDefault()
  }
}
</script>

<template>
  <div>
    <mp-checkbox v-model="spaceOnly">键盘操作仅使用空格</mp-checkbox>
    <mp-cell
      title="配送地址"
      description="北门入口"
      clickable
      ripple
      border
      :border-offset="16"
      action-aria-label="查看配送地址"
      @keydown="handleKeydown"
      @click="open = !open"
    >
      <template #extra>
        <mp-button
          size="sm"
          :status="pinned ? 'primary' : 'default'"
          :variant="pinned ? 'tonal' : 'outline'"
          :aria-pressed="pinned"
          @keydown.stop
          @click.stop="pinned = !pinned"
        >
          固定地址
        </mp-button>
      </template>
    </mp-cell>
    <mp-cell title="预约配送" description="工作日 9:00–18:00" />
    <p v-if="open">请从北门入口配送。</p>
  </div>
</template>
