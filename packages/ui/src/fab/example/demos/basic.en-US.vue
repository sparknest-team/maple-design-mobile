<script setup>
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const demoText = {
  basic: 'Basic usage',
  preview: 'Live preview',
  previewHint:
    'Click the floating button to expand or collapse it. Click an action for feedback. Settings below take effect immediately.',
  dragHint: 'Drag the button from the screen corner. Turn dragging off to restore its preview position.',
  hiddenState: 'Button hidden',
  expandedState: 'Actions expanded',
  collapsedState: 'Actions collapsed',
  profile: 'View user',
  complete: 'Mark complete',
  notify: 'Send reminder',
  type: 'Theme color button',
  trigger: 'Trigger',
  direction: 'Action menu direction',
  position: 'Trigger position',
  default: 'Default',
  primary: 'Primary',
  info: 'Information',
  success: 'Success',
  warning: 'Warning',
  danger: 'Danger',
  drag: 'Drag',
  disabled: 'Disabled',
  elevation: 'Elevation',
  triggerToggle: 'Trigger display/Hidden',
  actionsToggle: 'Action menu open/Collapse',
  customTrigger: 'Custom trigger',
  toggle: 'Toggle',
}

const open = ref(false)

function runAction(action) {
  Message.info(demoText[action] ?? String(action))
  open.value = false
}
</script>

<template>
  <div class="fab-demo-stage">
    <p>
      Click the floating button to expand or collapse it. Click an action for feedback. Settings below take effect
      immediately.
    </p>
    <mp-fab v-model:open="open" :fixed="false" :popup-container="false" status="primary">
      <mp-button status="info" variant="tonal" :elevation="false" aria-label="View user" @click="runAction('profile')">
        <template #icon><m-icon-user-circle-fill /></template>
      </mp-button>
      <mp-button
        status="success"
        variant="tonal"
        :elevation="false"
        aria-label="Mark complete"
        @click="runAction('complete')"
      >
        <template #icon><m-icon-checkbox-marked-circle-fill /></template>
      </mp-button>
      <mp-button
        status="warning"
        variant="tonal"
        :elevation="false"
        aria-label="Send reminder"
        @click="runAction('notify')"
      >
        <template #icon><m-icon-bell-fill /></template>
      </mp-button>
    </mp-fab>
  </div>
</template>

<style scoped>
.fab-demo-stage {
  position: relative;
  box-sizing: border-box;
  min-height: 250px;
  padding: 16px;
  overflow: hidden;
  border: 1px dashed var(--mp-sys-color-border-default);
  border-radius: 8px;
}
.fab-demo-stage p {
  max-width: calc(100% - 72px);
  margin: 0;
  color: var(--mp-sys-color-content-tertiary);
  font-size: 13px;
  line-height: 1.5;
}
</style>
