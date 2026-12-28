<script setup>
import '@maple-design/ui-vue/utilities/style'
</script>
<template>
  <div class="demo mp-px-16 mp-py-16">
    <div class="mp-content-primary mp-mb-8">mp-content-primary Primary text</div>
    <div class="mp-content-secondary mp-mb-8">mp-content-secondary Secondary</div>
    <div class="mp-content-tertiary mp-mb-8">mp-content-tertiary Supporting</div>
    <div class="mp-content-decorative">mp-content-decorative Subtle</div>
    <div class="mp-content-tertiary mp-mt-24">
      PC For typography utilities see Cedar Typography; Mobile using token / Utility classes CSS.
    </div>
  </div>
</template>

<style lang="less">
@import '../../style/theme/css-variables.less';
@import '../../utilities/style/utilities.less';
</style>
<style lang="less" scoped>
.mp-px-16 {
  padding-inline: 16px;
}
.mp-py-16 {
  padding-block: 16px;
}
.mp-mb-8 {
  margin-bottom: 8px;
}
.mp-mt-24 {
  margin-top: 24px;
}
</style>
