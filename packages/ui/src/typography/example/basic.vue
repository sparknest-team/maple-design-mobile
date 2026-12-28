<template>
  <div class="demo mp-px-16 mp-py-16">
    <div class="mp-content-primary mp-mb-8">mp-content-primary 主文案</div>
    <div class="mp-content-secondary mp-mb-8">mp-content-secondary 次级</div>
    <div class="mp-content-tertiary mp-mb-8">mp-content-tertiary 辅助</div>
    <div class="mp-content-decorative">mp-content-decorative 弱化</div>
    <div class="mp-content-tertiary mp-mt-24">PC 排版工具类见 Cedar Typography；Mobile 用 token / 原子化 CSS。</div>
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
