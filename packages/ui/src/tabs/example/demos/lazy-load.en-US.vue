<template>
  <mp-tabs default-value="overview" lazy-load>
    <mp-tabs-navs aria-label="Details category">
      <mp-tab-nav name="overview" title="Overview" />
      <mp-tab-nav name="details" title="Details" />
    </mp-tabs-navs>
    <mp-tabs-items>
      <mp-tab-item name="overview">Overview mounts on first open.</mp-tab-item>
      <mp-tab-item name="details" destroy-on-hide>Details unmount on exit and mount again when reopened.</mp-tab-item>
    </mp-tabs-items>
  </mp-tabs>
</template>
