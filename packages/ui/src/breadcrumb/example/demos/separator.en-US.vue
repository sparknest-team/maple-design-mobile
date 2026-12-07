<script setup></script>

<template>
  <mp-space direction="column">
    <mp-breadcrumb>
      <template #separator>
        <m-icon-menu-right style="margin: 1px 4px 0" />
      </template>
      <mp-breadcrumb-item>Home</mp-breadcrumb-item>
      <mp-breadcrumb-item>Level one</mp-breadcrumb-item>
      <mp-breadcrumb-item>Level two</mp-breadcrumb-item>
    </mp-breadcrumb>
    <mp-breadcrumb separator="~">
      <mp-breadcrumb-item>Home</mp-breadcrumb-item>
      <mp-breadcrumb-item>Channel</mp-breadcrumb-item>
      <mp-breadcrumb-item>News</mp-breadcrumb-item>
    </mp-breadcrumb>
    <mp-breadcrumb>
      <mp-breadcrumb-item>Home</mp-breadcrumb-item>
      <mp-breadcrumb-item separator="~">Level one</mp-breadcrumb-item>
      <mp-breadcrumb-item>Level two</mp-breadcrumb-item>
    </mp-breadcrumb>
  </mp-space>
</template>
