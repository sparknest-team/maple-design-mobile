<script setup></script>

<template>
  <mp-space direction="column">
    <mp-breadcrumb>
      <template #separator>
        <m-icon-menu-right style="margin: 1px 4px 0" />
      </template>
      <mp-breadcrumb-item>首页</mp-breadcrumb-item>
      <mp-breadcrumb-item>一级</mp-breadcrumb-item>
      <mp-breadcrumb-item>二级</mp-breadcrumb-item>
    </mp-breadcrumb>
    <mp-breadcrumb separator="~">
      <mp-breadcrumb-item>首页</mp-breadcrumb-item>
      <mp-breadcrumb-item>频道</mp-breadcrumb-item>
      <mp-breadcrumb-item>新闻</mp-breadcrumb-item>
    </mp-breadcrumb>
    <mp-breadcrumb>
      <mp-breadcrumb-item>首页</mp-breadcrumb-item>
      <mp-breadcrumb-item separator="~">一级</mp-breadcrumb-item>
      <mp-breadcrumb-item>二级</mp-breadcrumb-item>
    </mp-breadcrumb>
  </mp-space>
</template>
