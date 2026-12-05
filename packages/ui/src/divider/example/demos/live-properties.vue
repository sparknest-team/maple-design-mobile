<script setup>
import { ref } from 'vue'

const vertical = ref(false)
const text = ref(false)
const invisible = ref(false)
const hairline = ref(false)
</script>

<template>
  <section class="divider-live-demo">
    <div class="controls">
      <mp-checkbox v-model="vertical" edit-mode="direct">竖直分割线</mp-checkbox>
      <mp-checkbox v-model="text" edit-mode="direct">显示文字</mp-checkbox>
      <mp-checkbox v-model="invisible" edit-mode="direct">透明</mp-checkbox>
      <mp-checkbox v-model="hairline" edit-mode="direct">细线</mp-checkbox>
    </div>
    <p role="status">方向：{{ vertical ? '竖直' : '水平' }}，透明度： {{ invisible ? 0 : 1 }}</p>
    <div class="preview" :class="{ vertical }">
      <span>之前</span>
      <mp-divider
        data-testid="live-divider"
        :orientation="vertical ? 'vertical' : 'horizontal'"
        :opacity="invisible ? 0 : 1"
        :hairline="hairline"
        :thickness="4"
        :inset="[8, 16]"
        :spacing="[12, 20]"
        ><template v-if="text" #default>分区</template></mp-divider
      >
      <span>之后</span>
    </div>
  </section>
</template>

<style scoped>
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.controls label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.preview {
  display: flex;
  flex-direction: column;
  min-height: 160px;
}
.preview.vertical {
  flex-direction: row;
  align-items: center;
}
</style>
