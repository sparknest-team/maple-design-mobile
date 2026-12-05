<template>
  <div>
    <div class="vertical-row">
      <span>之前</span>
      <mp-divider orientation="vertical" />
      <span>中间</span>
      <mp-divider orientation="vertical" type="dashed" />
      <span>之后</span>
    </div>
    <div class="vertical-labels">
      <mp-divider orientation="vertical" text-align="start" description="起点" />
      <mp-divider orientation="vertical" description="居中" />
      <mp-divider orientation="vertical" text-align="end" description="终点" />
    </div>
  </div>
</template>

<style scoped>
.vertical-row {
  display: flex;
  align-items: center;
  min-height: 40px;
}
.vertical-labels {
  display: flex;
  height: 160px;
}
</style>
