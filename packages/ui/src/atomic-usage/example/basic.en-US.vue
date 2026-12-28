<script setup>
import '@maple-design/ui-vue/utilities/style'
</script>
<template>
  <div class="demo mp-px-16 mp-py-16">
    <div class="mp-content-tertiary mp-mb-8">Flex · Spacing · Truncate</div>
    <div class="mp-flex mp-items-center mp-justify-between mp-gap-8 mp-rounded-md mp-bg-primary mp-px-12 mp-py-8">
      <span class="mp-text-white">start</span>
      <span class="mp-text-white mp-truncate" style="max-width: 96px">A very long title that wraps across lines</span>
    </div>

    <div class="mp-content-tertiary mp-mt-24 mp-mb-8">Size · 1 = 1px</div>
    <div class="mp-flex mp-items-end mp-gap-8">
      <div class="box mp-h-24 mp-w-24">24</div>
      <div class="box mp-h-40 mp-w-40">40</div>
      <div class="box mp-h-56 mp-w-56">56</div>
    </div>

    <div class="mp-content-tertiary mp-mt-24 mp-mb-8">line-clamp-2</div>
    <div class="mp-line-clamp-2 mp-rounded-md mp-bg-info mp-p-12">
      This longer text demonstrates two-line truncation. Keep reading to see where the extra text is clipped.
    </div>
  </div>
</template>

<style lang="less">
.box {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: var(--mp-sys-color-action-primary);
  border-radius: 4px;
  font-size: 12px;
}
</style>
