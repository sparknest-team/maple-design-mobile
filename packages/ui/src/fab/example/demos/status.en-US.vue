<script setup>
import { ref } from 'vue'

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

const status = ref('primary')
</script>

<template>
  <mp-radio-group v-model="status">
    <mp-radio v-for="item in ['default', 'primary', 'info', 'success', 'warning', 'danger']" :key="item" :value="item">
      {{ demoText[item] ?? String(item) }}
    </mp-radio>
  </mp-radio-group>
  <div class="fab-demo-stage">
    <mp-fab :fixed="false" :popup-container="false" :status="status" />
  </div>
</template>

<style scoped>
.fab-demo-stage {
  position: relative;
  min-height: 120px;
  margin-top: 16px;
  overflow: hidden;
  border: 1px dashed var(--mp-sys-color-border-default);
  border-radius: 8px;
}
</style>
