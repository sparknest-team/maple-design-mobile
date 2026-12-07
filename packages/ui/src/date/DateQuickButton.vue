<template>
  <Button
    variant="text"
    status="primary"
    class="mp-date-panel-actions__quick"
    :aria-label="open ? '返回日期时间选择' : '快捷选择'"
    :aria-pressed="Boolean(open)"
    :disabled="disabled"
  >
    <IconThunderbolt :size="20" aria-hidden="true" />
  </Button>
</template>
<script setup lang="ts">
import { IconThunderbolt } from '@maple-design/icons-vue'
import Button from '../button/base'

defineProps<{ open?: boolean; disabled?: boolean }>()
</script>
